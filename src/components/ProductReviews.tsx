import { Star, ThumbsUp, MessageCircle } from 'lucide-react';

interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  content: string;
  helpful: number;
}

const mockReviews: Review[] = [
  {
    id: "rev-1",
    author: "A***i",
    rating: 5,
    date: "2 days ago",
    title: "Incredible Quality, Exceeded Expectations!",
    content: "The build quality is phenomenal. I've been using this gear for my daily setup, and it flawlessly handles everything I throw at it. Delivery was also super fast.",
    helpful: 24
  },
  {
    id: "rev-2",
    author: "B***a",
    rating: 4,
    date: "1 week ago",
    title: "Solid performance for the price",
    content: "Its features are packed tight for what you pay. I wish the battery lasted slightly longer under heavy load, but everything else is premium.",
    helpful: 8
  },
  {
    id: "rev-3",
    author: "R***o",
    rating: 5,
    date: "3 weeks ago",
    title: "Absolutely flawless",
    content: "If you're on the fence about getting this, just do it. The specs match real-world performance perfectly. The store is also very responsive.",
    helpful: 42
  }
];

export const ProductReviews = ({ overallRating, totalReviews }: { overallRating?: number, totalReviews?: number }) => {
  return (
    <div className="mt-16 pt-10 border-t border-border">
      <h2 className="font-semibold text-2xl mb-8 flex items-center gap-3">
        Customer Reviews
        <span className="text-sm font-normal text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
          {totalReviews || mockReviews.length}
        </span>
      </h2>

      <div className="grid md:grid-cols-[300px_1fr] gap-10">
        {/* Rating Breakdown Section */}
        <div className="glass-card p-6 h-fit">
          <div className="text-center mb-6">
            <h3 className="text-5xl font-bold flex items-center justify-center gap-2">
              {overallRating || '4.8'}
              <span className="text-xl text-muted-foreground font-normal">/ 5</span>
            </h3>
            <div className="flex items-center justify-center text-yellow-500 mt-3 mb-1">
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} className={overallRating && overallRating < 4.8 ? "opacity-50" : ""} />
            </div>
            <p className="text-sm text-muted-foreground">Based on {totalReviews || mockReviews.length} global ratings</p>
          </div>
          
          <div className="space-y-3">
            {[5, 4, 3, 2, 1].map((star) => (
              <div key={star} className="flex items-center gap-3 text-sm">
                <span className="w-4 text-muted-foreground">{star}</span>
                <Star size={14} className="text-muted-foreground fill-muted-foreground" />
                <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-yellow-500 rounded-full"
                    style={{ width: star === 5 ? '75%' : star === 4 ? '20%' : star === 3 ? '5%' : '0%' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews List */}
        <div className="space-y-8">
          {mockReviews.map((review) => (
            <div key={review.id} className="pb-8 border-b border-border/60 last:border-0 last:pb-0">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/10 text-primary font-bold flex items-center justify-center rounded-full text-xs">
                    {review.author[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{review.author}</p>
                    <p className="text-xs text-muted-foreground">{review.date}</p>
                  </div>
                </div>
                <div className="flex items-center text-yellow-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" className={i >= review.rating ? "text-muted opacity-30" : ""} />
                  ))}
                </div>
              </div>
              <h4 className="font-semibold text-foreground mb-2 mt-4">{review.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {review.content}
              </p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <button className="flex items-center gap-1.5 hover:text-primary transition-colors">
                  <ThumbsUp size={14} />
                  Helpful ({review.helpful})
                </button>
                <button className="flex items-center gap-1.5 hover:text-primary transition-colors">
                  <MessageCircle size={14} />
                  Comment
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
