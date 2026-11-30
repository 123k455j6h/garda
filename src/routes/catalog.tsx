import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ProductCard } from "@/components/product-card";
import { brandOrder, brands, isBrand } from "@/data/brands";
import {
  brandName,
  catalogProducts,
  categories,
  categoryName,
  countLabel,
  isCategory,
  isWeapon,
  weaponOrder,
  weapons,
  type BrandId,
  type CatalogQuery,
  type CategoryId,
  type WeaponId,
} from "@/data/catalog";
import { cn } from "@/lib/cn";

export const Route = createFileRoute("/catalog")({
  validateSearch: (search: Record<string, unknown>): CatalogQuery => ({
    cat: isCategory(search.cat) ? search.cat : "all",
    weapon: isWeapon(search.weapon) ? search.weapon : "all",
    brand: isBrand(search.brand) ? search.brand : "all",
  }),
  head: ({ match }) => {
    const brand = isBrand(match.search.brand) ? brandName(match.search.brand) : "";
    const cat = isCategory(match.search.cat) ? categoryName(match.search.cat) : "";
    const title = [brand, cat, "Каталог"].filter(Boolean).join(" · ");
    return { meta: [{ title: `${title} — ГАРДА` }] };
  },
  component: CatalogPage,
});

function CatalogPage() {
  const query = Route.useSearch();
  const list = catalogProducts(query);
  const heading = query.brand !== "all" ? brands[query.brand].name : "Каталог";
  const note =
    query.brand !== "all"
      ? brands[query.brand].story
      : "Все полки сразу: одежда, маски, электроды, перчатки и обувь. Оружие и марку можно сузить фильтрами.";

  return (
    <main className="pb-16">
      <div className="mx-auto max-w-6xl px-4 pt-8">
        <p className="text-xs tracking-widest text-muted">Полки · без выбора оружия</p>
        <h1 className="mt-3 font-display text-5xl leading-tight md:text-6xl">{heading}</h1>
        <span className="rule mt-4 block h-px w-16 origin-left bg-seal" aria-hidden />
        <p className="mt-4 max-w-2xl text-sm text-muted">{note}</p>
      </div>

      <FilterBar query={query} />

      <div className="mx-auto max-w-6xl px-4 pt-8">
        <p className="text-sm tabular-nums text-muted">{countLabel(list.length)}</p>
        {list.length === 0 ? (
          <p className="mt-8 text-muted">На этой полке пусто. Снимите марку или оружие.</p>
        ) : (
          <ul className="rise-grid mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((product) => (
              <li key={product.id} className="rise-in min-w-0">
                <ProductCard product={product} from={product.weapons[0] ?? "sabre"} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}

function FilterBar({ query }: { query: CatalogQuery }) {
  return (
    <div className="sticky top-16 z-20 mt-8 border-y border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3">
        <ChipRow label="Полка">
          <Chip search={{ ...query, cat: "all" }} active={query.cat === "all"}>
            Все
          </Chip>
          {categories.map((category) => (
            <Chip
              key={category.id}
              search={{ ...query, cat: category.id }}
              active={query.cat === category.id}
            >
              {category.name}
            </Chip>
          ))}
        </ChipRow>
        <ChipRow label="Оружие">
          <Chip search={{ ...query, weapon: "all" }} active={query.weapon === "all"}>
            Все
          </Chip>
          {weaponOrder.map((id) => (
            <Chip
              key={id}
              search={{ ...query, weapon: id }}
              active={query.weapon === id}
            >
              {weapons[id].name}
            </Chip>
          ))}
        </ChipRow>
        <ChipRow label="Марка" scroll>
          <Chip search={{ ...query, brand: "all" }} active={query.brand === "all"}>
            Все
          </Chip>
          {brandOrder.map((id) => (
            <Chip
              key={id}
              search={{ ...query, brand: id }}
              active={query.brand === id}
            >
              {brands[id].name}
            </Chip>
          ))}
        </ChipRow>
      </div>
    </div>
  );
}

function ChipRow({
  label,
  children,
  scroll = false,
}: {
  label: string;
  children: ReactNode;
  scroll?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <span className="w-16 shrink-0 text-xs tracking-widest text-muted">{label}</span>
      <div
        className={cn("flex gap-2", scroll ? "flex-nowrap overflow-x-auto pb-1" : "flex-wrap")}
        role="group"
        aria-label={label}
      >
        {children}
      </div>
    </div>
  );
}

function Chip({
  active,
  children,
  search,
}: {
  active: boolean;
  children: ReactNode;
  search: { cat: CategoryId | "all"; weapon: WeaponId | "all"; brand: BrandId | "all" };
}) {
  return (
    <Link
      to="/catalog"
      search={search}
      aria-current={active ? "page" : undefined}
      className={cn(
        "press inline-flex h-11 shrink-0 items-center border px-3 text-sm",
        active ? "border-ink bg-ink text-paper" : "border-line bg-card text-ink",
      )}
    >
      {children}
    </Link>
  );
}
