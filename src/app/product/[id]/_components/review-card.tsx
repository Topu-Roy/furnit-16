import { MessageCircle, Star, ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Review {
  id: string;
  User: {
    name: string;
  };
  rating: number;
  comment: string;
  createdAt: Date;
}

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const initials = review.User.name
    .split(" ")
    .map(n => n.charAt(0).toUpperCase())
    .join("")
    .slice(0, 2);

  const formattedDate = new Date(review.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <article className="border-border bg-card hover:border-primary/20 rounded-lg border p-5 transition-all duration-200">
      {/* Header with avatar and metadata */}
      <div className="flex items-start gap-4">
        <div className="bg-primary/10 text-primary ring-primary/5 flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-semibold ring-2">
          {initials}
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
            <h3 className="text-foreground truncate font-semibold">{review.User.name}</h3>
            <time className="text-muted-foreground text-xs whitespace-nowrap">{formattedDate}</time>
          </div>

          <div className="mb-3 flex items-center gap-2">
            <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 transition-colors ${
                    i < review.rating ? "fill-primary text-primary" : "text-muted-foreground/30"
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="text-muted-foreground text-xs font-medium">{review.rating}.0</span>
          </div>
        </div>
      </div>

      <p className="text-foreground mb-4 pl-16 text-sm leading-relaxed">{review.comment}</p>

      <div className="flex items-center gap-2 pl-16">
        <Button variant="ghost" size="sm" className="h-8 gap-2 text-xs" aria-label="Mark as helpful">
          <ThumbsUp className="h-4 w-4" />
          <span className="hidden sm:inline">Helpful</span>
        </Button>
        <Button variant="ghost" size="sm" className="h-8 gap-2 text-xs" aria-label="Reply to review">
          <MessageCircle className="h-4 w-4" />
          <span className="hidden sm:inline">Reply</span>
        </Button>
      </div>
    </article>
  );
}
