import Rating from "./Rating";

export interface ReviewCardProps {
  authorName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export default function ReviewCard({ authorName, rating, comment, createdAt }: ReviewCardProps) {
  return (
    <article className="space-y-2 border-b border-gray-200 py-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">{authorName}</span>
        <span className="text-xs text-gray-400">{createdAt}</span>
      </div>
      <Rating value={rating} />
      <p className="text-sm text-gray-600">{comment}</p>
    </article>
  );
}
