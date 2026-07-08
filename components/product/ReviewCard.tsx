import Rating from "./Rating";

export interface ReviewCardProps {
  authorName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export default function ReviewCard({ authorName, rating, comment, createdAt }: ReviewCardProps) {
  return (
    <article className="space-y-2 border-b border-[var(--border-default)] py-4">
      <div className="flex items-center justify-between">
        <span className="[font:var(--t-description-default-regular)]">{authorName}</span>
        <span className="[font:var(--t-description-default-regular)] text-[var(--text-hint)]">{createdAt}</span>
      </div>
      <Rating value={rating} />
      <p className="[font:var(--t-body-default-regular)] text-[var(--text-secondary)]">{comment}</p>
    </article>
  );
}
