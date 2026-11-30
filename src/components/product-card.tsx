import { Link } from "@tanstack/react-router";
import { brandName, formatPrice, type Product, type WeaponId } from "@/data/catalog";
import { GearImage } from "@/components/gear-image";

export function ProductCard({ product, from }: { product: Product; from: WeaponId }) {
  return (
    <Link
      to="/product/$id"
      params={{ id: product.id }}
      search={{ from }}
      className="press group flex h-full flex-col border border-line bg-card hover:border-ink"
    >
      <GearImage src={product.image} alt="" label={product.name} />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs tracking-widest text-muted">{brandName(product.line)}</p>
        <h2 className="font-display text-2xl leading-tight">{product.name}</h2>
        <p className="text-sm text-muted">{product.blurb}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <span className="tabular-nums">{formatPrice(product.price)}</span>
          <span className="text-sm text-seal">Смотреть</span>
        </div>
      </div>
    </Link>
  );
}