import { Link } from "@tanstack/react-router";
import { brands, brandOrder, type BrandId } from "@/data/brands";
import { formatPrice, priceFrom } from "@/data/catalog";

export function BrandCard({ id, index }: { id: BrandId; index: number }) {
  const brand = brands[id];
  const label = String(index + 1).padStart(2, "0");

  return (
    <Link
      to="/catalog"
      search={{ brand: id, cat: "all", weapon: "all" }}
      className="press group flex h-full flex-col border border-line bg-card p-4 hover:border-ink"
    >
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-xs tracking-widest text-muted">{label}</span>
        <span className="text-xs text-muted">{brand.place}</span>
      </div>
      <h2 className="mt-3 font-display text-4xl leading-none">{brand.name}</h2>
      <span className="rule mt-4 block h-px w-10 bg-seal" aria-hidden />
      <p className="mt-4 text-sm text-muted">{brand.blurb}</p>
      <p className="mt-2 text-sm leading-relaxed">{brand.story}</p>
      <div className="mt-auto flex items-end justify-between gap-3 pt-6">
        <span className="tabular-nums">от {formatPrice(priceFrom(id))}</span>
        <span className="text-sm text-seal">В каталог</span>
      </div>
    </Link>
  );
}

export function BrandGrid() {
  return (
    <ul className="rise-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {brandOrder.map((id, index) => (
        <li key={id} className="rise-in min-w-0">
          <BrandCard id={id} index={index} />
        </li>
      ))}
    </ul>
  );
}
