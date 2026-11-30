import { useEffect, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { weapons } from "@/data/catalog";
import { useShop } from "@/store/shop";

export function Shell({ children }: { children: ReactNode }) {
  const hydrated = useShop((state) => state.hydrated);
  const weapon = useShop((state) => state.weapon);
  const count = useShop((state) =>
    state.hydrated ? state.lines.reduce((sum, line) => sum + line.qty, 0) : 0,
  );

  useEffect(() => {
    const persistApi = useShop.persist;
    const finish = () => useShop.setState({ hydrated: true });
    const unsubscribe = persistApi.onFinishHydration(finish);
    if (persistApi.hasHydrated()) finish();
    else void persistApi.rehydrate();
    return unsubscribe;
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <p className="bg-ink px-4 py-2 text-center text-xs text-balance text-paper">
        Витрина для просмотра: корзина работает, оплата не подключена.
      </p>
      <header className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2">
          <Link to="/" className="inline-flex h-11 items-center gap-2 font-display text-2xl tracking-wide">
            <span className="inline-block h-5 w-px bg-seal" aria-hidden />
            ГАРДА
          </Link>
          <nav className="flex flex-wrap items-center justify-end gap-1 text-sm" aria-label="Магазин">
            <Link
              to="/catalog"
              search={{ cat: "all", weapon: "all", brand: "all" }}
              className="inline-flex h-11 items-center px-2"
            >
              Каталог
            </Link>
            <Link to="/brands" className="inline-flex h-11 items-center px-2">
              Марки
            </Link>
            <Link to="/" className="inline-flex h-11 items-center px-2">
              Оружие
            </Link>
            {hydrated && weapon ? (
              <Link
                to="/shop"
                search={{ weapon, cat: "clothing" }}
                className="inline-flex h-11 items-center px-2"
              >
                {weapons[weapon].name}
              </Link>
            ) : null}
            <Link to="/cart" className="inline-flex h-11 items-center gap-2 px-2">
              Корзина
              {count > 0 ? (
                <span className="inline-flex h-6 min-w-6 items-center justify-center bg-seal px-1 text-xs tabular-nums text-onseal">
                  {count}
                </span>
              ) : null}
            </Link>
          </nav>
        </div>
      </header>
      <div className="flex-1">{children}</div>
      <footer className="mt-16 border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-2xl text-ink">ГАРДА</p>
            <p className="mt-1 max-w-sm">
              Фехтовальная форма Allstar, Uhlmann, Leon Paul, PBT, FWF, Prieur, StM, Absolute и Blue Gauntlet. Клинки не продаём.
            </p>
          </div>
          <p className="max-w-xs">Цены ориентировочные. Заявка остаётся в браузере и никуда не уходит.</p>
        </div>
      </footer>
    </div>
  );
}
