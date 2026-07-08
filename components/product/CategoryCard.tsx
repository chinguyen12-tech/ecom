import Image from "next/image";
import Link from "next/link";

export interface CategoryCardProps {
  slug: string;
  name: string;
  imageUrl?: string;
  productCount?: number;
}

export default function CategoryCard({ slug, name, imageUrl, productCount }: CategoryCardProps) {
  return (
    <Link
      href={`/category/${slug}`}
      className="group block overflow-hidden rounded-2xl bg-[var(--bg-surface)] shadow-[var(--shadow-light)] transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--black-03)]">
        {imageUrl && (
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        )}
      </div>
      <div className="p-4">
        <div className="[font:var(--t-header-default-bold)] text-[var(--text-default)]">{name}</div>
        {productCount !== undefined && (
          <div className="mt-0.5 [font:var(--t-description-default-regular)] text-[var(--text-hint)]">
            {productCount} products
          </div>
        )}
      </div>
    </Link>
  );
}
