import { createFileRoute, Link } from "@tanstack/react-router";
import { BrandGrid } from "@/components/brand-card";
import { brandOrder } from "@/data/brands";

export const Route = createFileRoute("/brands")({
  head: () => ({ meta: [{ title: "Марки — ГАРДА" }] }),
  component: BrandsPage,
});

function BrandsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-xs tracking-widest text-muted">
        <Link to="/catalog" search={{ cat: "all", weapon: "all", brand: "all" }} className="hover:text-ink">
          Каталог
        </Link>
        <span aria-hidden> · </span>
        {brandOrder.length} марок
      </p>
      <h1 className="mt-3 font-display text-5xl leading-tight md:text-6xl">Марки</h1>
      <span className="rule mt-4 block h-px w-16 origin-left bg-seal" aria-hidden />
      <p className="mt-4 max-w-2xl text-sm text-muted">
        У каждой марки — своя карточка, цена входа и короткое описание. Внутри те же размеры
        и характеристики, что в общем каталоге.
      </p>
      <div className="mt-8">
        <BrandGrid />
      </div>
    </main>
  );
}
