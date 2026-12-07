import { ClipboardList, Plus } from "lucide-react";

export default function EmptyState({ onResetFilters, onOpenForm, hasActiveFilters }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
        <ClipboardList className="h-6 w-6" />
      </div>
      <h3 className="mt-4 text-base font-bold text-slate-900">No tasks found</h3>
      <p className="mt-1 max-w-sm text-sm text-slate-500">
        {hasActiveFilters
          ? "No tasks match your current search or filter criteria. Try clearing your filters."
          : "Your task list is currently empty. Add your first task to start organizing your day."}
      </p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        {hasActiveFilters && (
          <button
            onClick={onResetFilters}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Reset Filters
          </button>
        )}
        <button
          onClick={onOpenForm}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" />
          <span>Add Task</span>
        </button>
      </div>
    </div>
  );
}