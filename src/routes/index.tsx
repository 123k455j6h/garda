import { createFileRoute, Link } from "@tanstack/react-router";
import { BrandGrid } from "@/components/brand-card";
import { GearImage } from "@/components/gear-image";
import { brandOrder } from "@/data/brands";
import { categories, weaponOrder, weapons } from "@/data/catalog";
import { useShop } from "@/store/shop";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const hydrated = useShop((state) => state.hydrated);
  const saved = useShop((state) => state.weapon);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <section>
        <div className="grid gap-8 border-b border-line pb-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-xs tracking-widest text-muted">КАТАЛОГ</p>
            <h1 className="mt-3 font-display text-5xl leading-tight md:text-7xl">Все полки сразу.</h1>
            <Link
              to="/catalog"
              search={{ cat: "all", weapon: "all", brand: "all" }}
              className="mt-4 inline-flex h-11 items-center text-seal"
            >
              Открыть каталог
            </Link>
          </div>
          <p className="self-end text-sm leading-relaxed text-muted md:col-span-5">
            Одежда, маска, электроды, перчатки и обувь — без предварительного выбора оружия.
            Марку можно сузить отдельно. Комплект под саблю, шпагу или рапиру остаётся ниже.
          </p>
        </div>
        <ol className="rise-grid mt-8 grid gap-px bg-line sm:grid-cols-5">
          {categories.map((category, index) => (
            <li key={category.id} className="rise-in bg-card">
              <Link
                to="/catalog"
                search={{ cat: category.id, weapon: "all", brand: "all" }}
                className="press flex h-full flex-col p-4 hover:bg-paper"
              >
                <span className="text-xs text-muted">0{index + 1}</span>
                <span className="mt-2 font-display text-2xl">{category.name}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-4xl">Марки</h2>
            <p className="mt-3 max-w-xl text-sm text-muted">
              {brandOrder.length} домов. На карточке — откуда марка, что у неё брать и цена входа.
            </p>
          </div>
          <Link to="/brands" className="inline-flex h-11 items-center text-sm text-seal">
            Все марки
          </Link>
        </div>
        <div className="mt-6">
          <BrandGrid />
        </div>
      </section>

      <section className="mt-16">
        <div className="grid gap-8 border-b border-line pb-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-xs tracking-widest text-muted">УСИ · ЦЗЯНСУ</p>
            <h2 className="mt-3 font-display text-5xl leading-tight md:text-6xl">Сначала — оружие.</h2>
            {hydrated && saved ? (
              <Link
                to="/shop"
                search={{ weapon: saved, cat: "clothing" }}
                className="mt-4 inline-flex h-11 items-center text-seal"
              >
                Продолжить: {weapons[saved].name}
              </Link>
            ) : null}
          </div>
          <p className="self-end text-sm leading-relaxed text-muted md:col-span-5">
            Комплект зависит от вида боя. У сабли и рапиры в зачёт идёт не всё тело, поэтому электрокуртка
            и маска другие, чем у шпаги.
          </p>
        </div>

        <div className="rise-grid mt-8 grid gap-4 md:grid-cols-3">
          {weaponOrder.map((id) => {
            const weapon = weapons[id];
            return (
              <Link
                key={id}
                to="/shop"
                search={{ weapon: id, cat: "clothing" }}
                className="press rise-in flex h-full flex-col border border-line bg-card hover:border-ink"
              >
                <GearImage src={weapon.image} alt="" label={weapon.name} priority />
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-xs tracking-widest text-muted">
                    {weapon.index} · {weapon.en}
                  </p>
                  <h3 className="mt-2 font-display text-4xl">{weapon.name}</h3>
                  <p className="mt-3 text-sm text-muted">{weapon.blurb}</p>
                  <ul className="mt-auto grid grid-cols-3 divide-x divide-line border-y border-line">
                    {weapon.facts.map((fact) => (
                      <li
                        key={fact}
                        className="flex min-h-14 items-center px-2 text-xs leading-snug first:pl-0"
                      >
                        {fact}
                      </li>
                    ))}
                  </ul>
                  <p className="pt-4 text-sm text-seal">Собрать комплект</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}