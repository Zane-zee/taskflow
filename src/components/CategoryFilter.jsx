import { CATEGORIES } from "../data/initialTasks";

export default function CategoryFilter({
  selectedCategory,
  onSelectCategory,
  statusFilter,
  onStatusFilterChange,
}) {
  const allCategories = ["All", ...CATEGORIES];

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {allCategories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                isActive
                  ? "bg-slate-900 text-white shadow-2xs"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Status Dropdown Filter */}
      <div className="flex items-center gap-2">
        <label htmlFor="status-filter" className="text-xs font-medium text-slate-500">
          Status:
        </label>
        <select
          id="status-filter"
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs focus:border-indigo-500 focus:outline-none"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
          <option value="important">Important</option>
        </select>
      </div>
    </div>
  );
}