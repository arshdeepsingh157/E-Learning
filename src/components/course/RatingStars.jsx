import { Star } from 'lucide-react'

const RatingStars = ({ rating }) => {
  return (
    <div className="flex items-center gap-1" aria-label={`Rating ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={14}
          className={
            star <= Math.round(rating)
              ? 'fill-amber-400 text-amber-400'
              : 'text-slate-300 dark:text-slate-600'
          }
        />
      ))}
      <span className="ml-1 text-xs font-semibold text-[color:var(--muted)]">
        {rating.toFixed(1)}
      </span>
    </div>
  )
}

export default RatingStars
