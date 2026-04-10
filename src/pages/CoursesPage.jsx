import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CourseCard from '../components/course/CourseCard'
import CourseFilters from '../components/course/CourseFilters'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { categories, courses, levels, priceFilters } from '../data/courses'
import {
  enrollInCourse,
  getEnrollmentsByUser,
  getWishlistByUser,
  toggleWishlistCourse,
} from '../utils/storage'

const defaultFilters = {
  category: 'All',
  level: 'All',
  price: 'All',
}

const CoursesPage = () => {
  const [filters, setFilters] = useState(defaultFilters)
  const [query, setQuery] = useState('')
  const [wishlist, setWishlist] = useState([])
  const [enrollments, setEnrollments] = useState([])
  const { user, isAuthenticated } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuthenticated) {
      setWishlist([])
      setEnrollments([])
      return
    }

    setWishlist(getWishlistByUser(user.id))
    setEnrollments(getEnrollmentsByUser(user.id))
  }, [isAuthenticated, user])

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const normalizedQuery = query.trim().toLowerCase()
      const searchableText = [
        course.title,
        course.description,
        course.category,
        course.instructor.name,
        ...course.tags,
      ]
        .join(' ')
        .toLowerCase()

      const matchesQuery =
        normalizedQuery.length === 0 || searchableText.includes(normalizedQuery)

      const matchesCategory =
        filters.category === 'All' || course.category === filters.category

      const matchesLevel = filters.level === 'All' || course.level === filters.level

      const matchesPrice =
        filters.price === 'All' ||
        (filters.price === 'Free' && course.price === 0) ||
        (filters.price === 'Paid' && course.price > 0)

      return matchesQuery && matchesCategory && matchesLevel && matchesPrice
    })
  }, [filters, query])

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const requireAuth = (message) => {
    if (isAuthenticated) {
      return true
    }

    showToast(message, 'info')
    navigate('/login')
    return false
  }

  const handleToggleWishlist = (courseId) => {
    if (!requireAuth('Please login to manage wishlist.')) {
      return
    }

    const nextWishlist = toggleWishlistCourse(user.id, courseId)
    setWishlist(nextWishlist)

    const isAdded = nextWishlist.includes(courseId)
    showToast(
      isAdded ? 'Course added to wishlist.' : 'Course removed from wishlist.',
      'success',
    )
  }

  const handleEnroll = (courseId) => {
    if (!requireAuth('Please login to enroll in a course.')) {
      return
    }

    const nextEnrollments = enrollInCourse(user.id, courseId)
    setEnrollments(nextEnrollments)
    showToast('You are now enrolled in this course.', 'success')
  }

  return (
    <section className="page-shell py-10">
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">
          Discover Learning Paths
        </p>
        <h1 className="mt-2 text-3xl font-extrabold md:text-4xl">Browse Courses</h1>
      </div>

      <CourseFilters
        filters={filters}
        onFilterChange={updateFilter}
        categories={categories}
        levels={levels}
        priceFilters={priceFilters}
        query={query}
        onQueryChange={setQuery}
      />

      <p className="mt-4 text-sm font-semibold text-[color:var(--muted)]">
        {filteredCourses.length} course{filteredCourses.length === 1 ? '' : 's'} found
      </p>

      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredCourses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            isWishlisted={wishlist.includes(course.id)}
            onToggleWishlist={handleToggleWishlist}
            onEnroll={handleEnroll}
            isEnrolled={enrollments.includes(course.id)}
          />
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="glass mt-5 p-6 text-center">
          <p className="font-semibold">No courses match your filters.</p>
          <p className="mt-1 text-sm text-[color:var(--muted)]">
            Try broader keywords or reset category/price filters.
          </p>
        </div>
      )}
    </section>
  )
}

export default CoursesPage
