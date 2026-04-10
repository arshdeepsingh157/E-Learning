const selectClassName =
  'w-full rounded-xl border border-slate-300 bg-white/70 px-3 py-2 text-sm outline-none ring-brand-300 transition focus:ring-2 dark:border-slate-600 dark:bg-slate-800'

const CourseFilters = ({
  filters,
  onFilterChange,
  categories,
  levels,
  priceFilters,
  query,
  onQueryChange,
}) => {
  return (
    <section className="glass p-4">
      <div className="grid gap-3 md:grid-cols-4">
        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-[color:var(--muted)]">
            Search
          </span>
          <input
            type="text"
            placeholder="Search courses, skills, instructor"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            className={selectClassName}
          />
        </label>

        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-[color:var(--muted)]">
            Category
          </span>
          <select
            value={filters.category}
            onChange={(event) => onFilterChange('category', event.target.value)}
            className={selectClassName}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-[color:var(--muted)]">
            Level
          </span>
          <select
            value={filters.level}
            onChange={(event) => onFilterChange('level', event.target.value)}
            className={selectClassName}
          >
            {levels.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-[color:var(--muted)]">
            Price
          </span>
          <select
            value={filters.price}
            onChange={(event) => onFilterChange('price', event.target.value)}
            className={selectClassName}
          >
            {priceFilters.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  )
}

export default CourseFilters
