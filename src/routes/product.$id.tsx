import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/button";
import { GearImage } from "@/components/gear-image";
import { ProductCard } from "@/components/product-card";
import { cn } from "@/lib/cn";
import {
  categoryName,
  brandName,
  formatPrice,
  getProduct,
  isWeapon,
  productsFor,
  weapons,
  type Product,
  type WeaponId,
} from "@/data/catalog";
import { useShop } from "@/store/shop";

export const Route = createFileRoute("/product/$id")({
  validateSearch: (search: Record<string, unknown>): { from: WeaponId } => ({
    from: isWeapon(search.from) ? search.from : "sabre",
  }),
  loader: ({ params }) => {
    const product = getProduct(params.id);
    return { name: product?.name ?? "Карточка" };
  },
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.name ?? "Карточка"} — ГАРДА` }],
  }),
  component: ProductPage,
});

function ProductPage() {
  const { id } = Route.useParams();
  const product = getProduct(id);
  if (!product) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-20">
        <h1 className="font-display text-5xl">Нет в каталоге</h1>
        <Link to="/" className="mt-6 inline-flex h-12 items-center text-seal">
          К выбору оружия
        </Link>
      </main>
    );
  }
  return <ProductView key={product.id} product={product} />;
}

function ProductView({ product }: { product: Product }) {
  const { from } = Route.useSearch();
  const fallback = product.weapons[0] ?? from;
  const active: WeaponId = product.weapons.includes(from) ? from : fallback;
  const add = useShop((state) => state.add);
  const [size, setSize] = useState(product.sizes[0] ?? "");
  const [hand, setHand] = useState<"правая" | "левая">("правая");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const sizeLabel = product.hand ? `${size} · ${hand}` : size;
  const others = product.weapons.filter((id) => id !== active);
  const related = productsFor(active, product.category)
    .filter((item) => item.id !== product.id)
    .slice(0, 3);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <p className="text-sm text-muted">
        <Link to="/" className="hover:text-ink">
          Оружие
        </Link>
        <span aria-hidden> · </span>
        <Link to="/shop" search={{ weapon: active, cat: product.category }} className="hover:text-ink">
          {weapons[active].name}
        </Link>
        <span aria-hidden> · </span>
        <Link to="/shop" search={{ weapon: active, cat: product.category }} className="hover:text-ink">
          {categoryName(product.category)}
        </Link>
      </p>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div className="lg:sticky lg:top-20 lg:self-start">
          <GearImage src={product.image} alt={product.name} priority />
        </div>
        <div>
          <Link
            to="/catalog"
            search={{ brand: product.line, cat: "all", weapon: "all" }}
            className="text-xs tracking-widest text-muted hover:text-ink"
          >
            {brandName(product.line)}
          </Link>
          <h1 className="mt-2 font-display text-4xl leading-tight md:text-5xl">{product.name}</h1>
          <p className="mt-3 text-lg">{product.blurb}</p>
          <p className="mt-3 max-w-xl text-sm text-muted">{product.story}</p>
          <p className="mt-4 text-sm">{product.stock}</p>
          {others.length > 0 ? (
            <p className="mt-2 text-sm text-muted">
              Также: {others.map((id) => weapons[id].name).join(", ")}
            </p>
          ) : null}

          <fieldset className="mt-8">
            <legend className="text-sm text-muted">{product.sizeLabel}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.sizes.map((option) => {
                const pressed = option === size;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={pressed}
                    onClick={() => {
                      setSize(option);
                      setAdded(false);
                    }}
                    className={cn(
                      "inline-flex h-11 min-w-11 items-center justify-center border px-3 text-sm",
                      pressed ? "border-ink bg-ink text-paper" : "border-line bg-card text-ink",
                    )}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {product.hand ? (
            <fieldset className="mt-4">
              <legend className="text-sm text-muted">Рука</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {(["правая", "левая"] as const).map((option) => {
                  const pressed = option === hand;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => {
                        setHand(option);
                        setAdded(false);
                      }}
                      className={cn(
                        "inline-flex h-11 items-center border px-4 text-sm",
                        pressed ? "border-ink bg-ink text-paper" : "border-line bg-card text-ink",
                      )}
                    >
                      {option === "правая" ? "Правая" : "Левая"}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ) : null}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center border border-line">
              <button
                type="button"
                className="h-12 w-12 text-lg disabled:opacity-40"
                aria-label="Меньше"
                disabled={qty <= 1}
                onClick={() => {
                  setQty((value) => Math.max(1, value - 1));
                  setAdded(false);
                }}
              >
                −
              </button>
              <span className="w-8 text-center tabular-nums">{qty}</span>
              <button
                type="button"
                className="h-12 w-12 text-lg disabled:opacity-40"
                aria-label="Больше"
                disabled={qty >= 9}
                onClick={() => {
                  setQty((value) => Math.min(9, value + 1));
                  setAdded(false);
                }}
              >
                +
              </button>
            </div>
            <Button
              className="w-full sm:w-auto"
              onClick={() => {
                add(product.id, sizeLabel, qty);
                setAdded(true);
              }}
            >
              {added ? "Добавить ещё" : "В корзину"}
            </Button>
            <p className="font-display text-3xl tabular-nums">{formatPrice(product.price * qty)}</p>
          </div>
          {qty > 1 ? (
            <p className="mt-2 text-sm text-muted">{formatPrice(product.price)} за штуку</p>
          ) : null}
          {added ? (
            <p className="mt-3 text-sm">
              В корзине, размер {sizeLabel}.{" "}
              <Link to="/cart" className="text-seal">
                Перейти
              </Link>
            </p>
          ) : (
            <p className="mt-3 text-sm text-muted">Если размер уже в корзине, количество сложится. Максимум 9.</p>
          )}

          <details className="mt-8 border-t border-line">
            <summary className="flex h-12 items-center text-sm text-seal">Как снять размер</summary>
            <p className="pb-4 text-sm text-muted">{product.fit}</p>
          </details>

          <dl className="border-t border-line">
            <div className="grid grid-cols-2 gap-4 border-b border-line py-3 text-sm">
              <dt className="text-muted">Оружие</dt>
              <dd>{product.weapons.map((id) => weapons[id].name).join(", ")}</dd>
            </div>
            {product.specs.map((row) => (
              <div key={row.k} className="grid grid-cols-2 gap-4 border-b border-line py-3 text-sm">
                <dt className="text-muted">{row.k}</dt>
                <dd>{row.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="mt-16">
          <h2 className="font-display text-3xl">Рядом на полке</h2>
          <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.id}>
                <ProductCard product={item} from={active} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </main>
  );
}
