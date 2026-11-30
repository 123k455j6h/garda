import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button, buttonStyles } from "@/components/button";
import { GearImage } from "@/components/gear-image";
import { formatPrice, getProduct, weapons } from "@/data/catalog";
import { useShop, type OrderLine } from "@/store/shop";

const fieldClass = "h-12 w-full border border-line bg-card px-3 outline-none";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Корзина — ГАРДА" }] }),
  component: CartPage,
});

function CartPage() {
  const hydrated = useShop((state) => state.hydrated);
  const lines = useShop((state) => state.lines);
  const order = useShop((state) => state.order);

  if (!hydrated) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16">
        <p className="text-muted">Открываем корзину…</p>
      </main>
    );
  }

  if (order && lines.length === 0) return <Confirmation />;
  if (lines.length === 0) return <EmptyCart />;
  return <CartForm />;
}

function EmptyCart() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-display text-5xl">Корзина пуста</h1>
      <p className="mt-4 max-w-md text-muted">
        Сначала оружие, потом полка. Размер выбирается на карточке.
      </p>
      <Link to="/" className={`${buttonStyles()} mt-8`}>
        Выбрать оружие
      </Link>
    </main>
  );
}

function Confirmation() {
  const order = useShop((state) => state.order);
  const dismiss = useShop((state) => state.dismissOrder);
  const weapon = useShop((state) => state.weapon);
  if (!order) return null;

  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <p className="text-xs tracking-widest text-muted">Заявка</p>
      <h1 className="mt-3 font-display text-5xl">{order.id}</h1>
      <p className="mt-4 max-w-lg text-muted">
        Принята на словах. Деньги не списаны, письмо не ушло — можно спокойно собрать другой комплект.
        Запись лежит только в этом браузере.
      </p>
      <ul className="mt-8 divide-y divide-line border-y border-line">
        {order.lines.map((line) => (
          <li key={line.key} className="flex items-baseline justify-between gap-4 py-3 text-sm">
            <span>
              {line.name}
              <span className="text-muted"> · {line.size} · {line.qty}</span>
            </span>
            <span className="tabular-nums">{formatPrice(line.price * line.qty)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-right font-display text-3xl tabular-nums">{formatPrice(order.total)}</p>
      <p className="mt-6 text-sm">
        {order.buyer}, {order.city}. {order.phone}
        {order.comment ? ` — ${order.comment}` : ""}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/" onClick={() => dismiss()} className={buttonStyles()}>
          К выбору оружия
        </Link>
        {weapon ? (
          <Link
            to="/shop"
            search={{ weapon, cat: "clothing" }}
            onClick={() => dismiss()}
            className={buttonStyles({ tone: "ghost" })}
          >
            Ещё полистать {weapons[weapon].name.toLowerCase()}
          </Link>
        ) : null}
      </div>
    </main>
  );
}

function CartForm() {
  const lines = useShop((state) => state.lines);
  const setQty = useShop((state) => state.setQty);
  const remove = useShop((state) => state.remove);
  const clear = useShop((state) => state.clear);
  const placeOrder = useShop((state) => state.placeOrder);

  const [buyer, setBuyer] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [comment, setComment] = useState("");
  const [error, setError] = useState<string | null>(null);

  const detailed = lines.flatMap((line) => {
    const product = getProduct(line.productId);
    return product ? [{ ...line, product }] : [];
  });
  const total = detailed.reduce((sum, line) => sum + line.product.price * line.qty, 0);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const name = buyer.trim();
    const phoneDigits = phone.replace(/\D/g, "");
    const cityName = city.trim();
    if (name.length < 2) {
      setError("Как к вам обращаться?");
      return;
    }
    if (phoneDigits.length < 10) {
      setError("Телефон — хотя бы 10 цифр.");
      return;
    }
    if (cityName.length < 2) {
      setError("Город нужен, чтобы прикинуть доставку.");
      return;
    }
    if (detailed.length === 0) {
      setError("В корзине не осталось известных позиций.");
      return;
    }
    const snapshot: OrderLine[] = detailed.map((line) => ({
      key: line.key,
      productId: line.productId,
      name: line.product.name,
      size: line.size,
      qty: line.qty,
      price: line.product.price,
    }));
    const id = `ГР-${Math.floor(1000 + Math.random() * 9000)}`;
    placeOrder({
      id,
      lines: snapshot,
      total,
      buyer: name,
      phone: phone.trim(),
      city: cityName,
      comment: comment.trim(),
    });
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display text-5xl">Корзина</h1>
      <ul className="mt-8">
        {detailed.map((line) => (
          <li key={line.key} className="flex gap-4 border-b border-line py-4">
            <div className="w-20 shrink-0">
              <GearImage src={line.product.image} alt="" label={line.product.name} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Link
                    to="/product/$id"
                    params={{ id: line.product.id }}
                    search={{ from: line.product.weapons[0] ?? "sabre" }}
                    className="font-display text-2xl leading-tight"
                  >
                    {line.product.name}
                  </Link>
                  <p className="mt-1 text-sm text-muted">{line.size}</p>
                </div>
                <p className="tabular-nums">{formatPrice(line.product.price * line.qty)}</p>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <div className="flex items-center border border-line">
                  <button
                    type="button"
                    className="h-11 w-11 disabled:opacity-40"
                    aria-label="Меньше"
                    disabled={line.qty <= 1}
                    onClick={() => setQty(line.key, line.qty - 1)}
                  >
                    −
                  </button>
                  <span className="w-8 text-center tabular-nums">{line.qty}</span>
                  <button
                    type="button"
                    className="h-11 w-11 disabled:opacity-40"
                    aria-label="Больше"
                    disabled={line.qty >= 9}
                    onClick={() => setQty(line.key, line.qty + 1)}
                  >
                    +
                  </button>
                </div>
                <button type="button" className="h-11 px-2 text-sm text-seal" onClick={() => remove(line.key)}>
                  Убрать
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center justify-between">
        <button type="button" className="h-11 text-sm text-muted" onClick={() => clear()}>
          Очистить
        </button>
        <p className="font-display text-3xl tabular-nums">{formatPrice(total)}</p>
      </div>

      <form className="mt-10 border-t border-line pt-8" onSubmit={onSubmit}>
        <h2 className="font-display text-3xl">Заявка</h2>
        <p className="mt-2 max-w-lg text-sm text-muted">
          Контакты, чтобы заявка выглядела живой. Мы её никуда не отправляем и ничего не списываем.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1 block text-muted">Имя</span>
            <input
              required
              value={buyer}
              onChange={(event) => setBuyer(event.target.value)}
              autoComplete="name"
              className={fieldClass}
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block text-muted">Телефон</span>
            <input
              required
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              autoComplete="tel"
              inputMode="tel"
              placeholder="+7 900 000-00-00"
              className={`${fieldClass} placeholder:text-muted`}
            />
          </label>
          <label className="block text-sm sm:col-span-2">
            <span className="mb-1 block text-muted">Город</span>
            <input
              required
              value={city}
              onChange={(event) => setCity(event.target.value)}
              autoComplete="address-level2"
              className={fieldClass}
            />
          </label>
          <label className="block text-sm sm:col-span-2">
            <span className="mb-1 block text-muted">Комментарий</span>
            <textarea
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              maxLength={400}
              rows={3}
              className="w-full border border-line bg-card px-3 py-3 outline-none"
            />
          </label>
        </div>
        {error ? (
          <p role="alert" className="mt-4 text-sm text-seal">
            {error}
          </p>
        ) : null}
        <Button type="submit" className="mt-6 w-full sm:w-auto">
          Оставить заявку · {formatPrice(total)}
        </Button>
      </form>
    </main>
  );
}
