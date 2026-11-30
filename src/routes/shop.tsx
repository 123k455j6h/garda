import { useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ProductCard } from "@/components/product-card";
import { cn } from "@/lib/cn";
import {
  categories,
  categoryNote,
  countLabel,
  isCategory,
  isWeapon,
  kitFor,
  productsFor,
  weaponOrder,
  weapons,
  type CategoryId,
  type WeaponId,
} from "@/data/catalog";
import { useShop } from "@/store/shop";

type ShopSearch = { weapon: WeaponId; cat: CategoryId };

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): ShopSearch => ({
    weapon: isWeapon(search.weapon) ? search.weapon : "sabre",
    cat: isCategory(search.cat) ? search.cat : "clothing",
  }),
  head: ({ match }) => {
    const weapon = isWeapon(match.search.weapon) ? weapons[match.search.weapon].name : "Комплект";
    return { meta: [{ title: `${weapon} — ГАРДА` }] };
  },
  component: ShopPage,
});

function ShopPage() {
  const { weapon, cat } = Route.useSearch();
  const setWeapon = useShop((state) => state.setWeapon);

  useEffect(() => {
    setWeapon(weapon);
  }, [weapon, setWeapon]);

  const info = weapons[weapon];
  const list = productsFor(weapon, cat);
  const kit = cat === "clothing" ? kitFor(weapon) : [];
  const activeName = categories.find((item) => item.id === cat)?.name ?? "";

  return (
    <main className="pb-16">
      <div className="mx-auto max-w-6xl px-4 pt-8">
        <p className="text-xs tracking-widest text-muted">
          <Link to="/" className="hover:text-ink">
            Оружие
          </Link>
          <span aria-hidden> · </span>
          Комплект
        </p>
        <div className="mt-3 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h1 className="font-display text-5xl leading-tight md:text-6xl">{info.name}</h1>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Оружие">
            {weaponOrder.map((id) => {
              const active = id === weapon;
              return (
                <Link
                  key={id}
                  to="/shop"
                  search={{ weapon: id, cat }}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex h-11 items-center border px-3 text-sm",
                    active ? "border-ink bg-ink text-paper" : "border-line bg-card text-ink",
                  )}
                >
                  {weapons[id].name}
                </Link>
              );
            })}
          </div>
        </div>
        <p className="mt-4 max-w-2xl text-sm text-muted">{info.blurb}</p>
      </div>

      <nav aria-label="Полки" className="sticky top-16 z-20 mt-8 border-y border-line bg-paper/95 backdrop-blur">
        <ul className="mx-auto flex max-w-6xl flex-wrap px-2">
          {categories.map((category) => {
            const active = category.id === cat;
            return (
              <li key={category.id}>
                <Link
                  to="/shop"
                  search={{ weapon, cat: category.id }}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex h-12 items-center border-b-2 px-3 text-sm",
                    active ? "border-seal font-semibold text-ink" : "border-transparent text-muted",
                  )}
                >
                  {category.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mx-auto max-w-6xl px-4 pt-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl">{activeName}</h2>
            <p className="mt-2 max-w-2xl text-sm text-muted">{categoryNote(cat, weapon)}</p>
          </div>
          <p className="text-sm tabular-nums text-muted">{countLabel(list.length)}</p>
        </div>

        {kit.length > 0 ? (
          <div className="mt-6 border border-line bg-card p-4">
            <p className="text-xs tracking-widest text-muted">Клубный набор</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {kit.map((product) => (
                <li key={product.id}>
                  <Link
                    to="/product/$id"
                    params={{ id: product.id }}
                    search={{ from: weapon }}
                    className="inline-flex h-11 items-center border border-line bg-paper px-3 text-sm hover:border-ink"
                  >
                    {product.short}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {list.length === 0 ? (
          <p className="mt-8 text-muted">На этой полке для выбранного оружия пусто.</p>
        ) : (
          <ul className="rise-grid mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((product) => (
              <li key={product.id} className="rise-in min-w-0">
                <ProductCard product={product} from={weapon} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
