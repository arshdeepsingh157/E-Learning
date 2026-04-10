import { Heart, PlayCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatPriceInr } from '../../utils/currency'
import RatingStars from './RatingStars'

const CourseCard = ({
  course,
  isWishlisted,
  onToggleWishlist,
  onEnroll,
  isEnrolled,
}) => {
  return (
    <article className="glass group overflow-hidden">
      <div className="relative h-44 overflow-hidden">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <button
          type="button"
          onClick={() => onToggleWishlist(course.id)}
          className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-slate-700 transition hover:scale-105"
          aria-label="Toggle wishlist"
        >
          <Heart
            size={16}
            className={isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-slate-600'}
          />
        </button>
      </div>
      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="badge border-brand-200 bg-brand-50 text-brand-700">
            {course.level}
          </span>
          <span className="text-sm font-semibold text-[color:var(--muted)]">
            {course.duration}
          </span>
        </div>

        <h3 className="line-clamp-2 text-lg font-bold">{course.title}</h3>
        <p className="line-clamp-2 text-sm text-[color:var(--muted)]">{course.description}</p>

        <div className="flex items-center justify-between">
          <RatingStars rating={course.rating} />
          <p className="text-sm font-bold text-brand-700">
            {formatPriceInr(course.price)}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link to={`/courses/${course.id}`} className="btn-secondary flex-1">
            Details
          </Link>
          <button
            type="button"
            className="btn-primary flex-1"
            onClick={() => onEnroll(course.id)}
            disabled={isEnrolled}
          >
            <PlayCircle size={16} /> {isEnrolled ? 'Enrolled' : 'Enroll'}
          </button>
        </div>
      </div>
    </article>
  )
}

export default CourseCard
