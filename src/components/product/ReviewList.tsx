import { Star, CheckCircle } from "lucide-react";
import { Review } from "@/types";

interface ReviewListProps {
  reviews: Review[];
}

export function ReviewList({ reviews }: ReviewListProps) {
  if (reviews.length === 0) {
    return <p className="text-neutral-500 text-sm">No reviews yet. Be the first to review this product.</p>;
  }

  return (
    <div className="space-y-6">
      {reviews.map((review) => (
        <div key={review.id} className="border-b border-border pb-6 last:border-0">
          <div className="flex items-start justify-between mb-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{review.author}</span>
                {review.verified && (
                  <span className="flex items-center gap-1 text-accent text-[10px] font-bold uppercase">
                    <CheckCircle className="h-3 w-3" /> Verified
                  </span>
                )}
              </div>
              <div className="flex gap-0.5 mt-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 ${
                      i < review.rating ? "text-accent fill-accent" : "text-neutral-700"
                    }`}
                  />
                ))}
              </div>
            </div>
            <span className="text-xs text-neutral-600">{review.date}</span>
          </div>
          <h4 className="text-sm font-medium mb-1">{review.title}</h4>
          <p className="text-sm text-neutral-400 leading-relaxed">{review.body}</p>
        </div>
      ))}
    </div>
  );
}
