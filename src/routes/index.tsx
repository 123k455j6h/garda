import { createFileRoute, Link } from "@tanstack/react-router";
import { GearImage } from "@/components/gear-image";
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
      <div className="grid gap-8 border-b border-line pb-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="text-xs tracking-widest text-muted">УСИ · ЦЗЯНСУ</p>
          <h1 className="mt-3 font-display text-5xl leading-tight md:text-7xl">Сначала — оружие.</h1>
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
          и маска другие, чем у шпаги. Выберите оружие — откроются полки.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {weaponOrder.map((id) => {
          const weapon = weapons[id];
          return (
            <Link
              key={id}
              to="/shop"
              search={{ weapon: id, cat: "clothing" }}
              className="flex h-full flex-col border border-line bg-card transition-colors duration-200 hover:border-ink"
            >
              <GearImage src={weapon.image} alt="" label={weapon.name} priority />
              <div className="flex flex-1 flex-col p-4">
                <p className="text-xs tracking-widest text-muted">
                  {weapon.index} · {weapon.en}
                </p>
                <h2 className="mt-2 font-display text-4xl">{weapon.name}</h2>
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

      <section className="mt-16">
        <h2 className="font-display text-3xl">Дальше — пять полок</h2>
        <p className="mt-3 max-w-xl text-sm text-muted">
          После оружия идут одежда, маска, электроды, перчатки и обувь. На карточке — размер,
          характеристики и корзина.
        </p>
        <ol className="mt-6 grid gap-px bg-line sm:grid-cols-5">
          {categories.map((category, index) => (
            <li key={category.id} className="bg-card p-4">
              <span className="text-xs text-muted">0{index + 1}</span>
              <p className="mt-2 font-display text-2xl">{category.name}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
