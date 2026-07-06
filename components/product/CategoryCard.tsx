import Image from "next/image";
import Link from "next/link";

export interface CategoryCardProps {
  slug: string;
  name: string;
  imageUrl?: string;
}

export default function CategoryCard({ slug, name, imageUrl }: CategoryCardProps) {
  return (
    <Link
      href={`/category/${slug}`}
      className="group relative block aspect-[4/3] overflow-hidden rounded-lg bg-gray-100"
    >
      {imageUrl && (
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <span className="absolute inset-x-0 bottom-0 p-4 text-lg font-semibold text-white">
        {name}
      </span>
    </Link>
  );
}
