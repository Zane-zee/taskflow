import { Calendar, Star, Trash2, CheckCircle2, Circle } from "lucide-react";

export default function TaskCard({ task, onToggleComplete, onToggleImportant, onDelete }) {
  const { id, title, description, category, dueDate, priority, completed, important } = task;

  const priorityStyles = {
    High: "bg-rose-50 text-rose-700 border-rose-200/70",
    Medium: "bg-amber-50 text-amber-700 border-amber-200/70",
    Low: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
  };

  const categoryStyles = {
    School: "bg-indigo-50 text-indigo-700",
    Work: "bg-sky-50 text-sky-700",
    Personal: "bg-purple-50 text-purple-700",
    Others: "bg-slate-100 text-slate-700",
  };

  return (
    <div
      className={`group flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-xs transition hover:shadow-md ${
        completed ? "border-slate-200/70 bg-slate-50/60" : "border-slate-200"
      }`}
    >
      <div>
        {/* Top Row: Complete Button, Title, Star & Delete */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <button
              onClick={() => onToggleComplete(id)}
              className="mt-0.5 shrink-0 text-slate-400 transition hover:text-indigo-600"
              aria-label={completed ? "Mark as pending" : "Mark as completed"}
            >
              {completed ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              ) : (
                <Circle className="h-5 w-5" />
              )}
            </button>

            <div>
              <h3
                className={`text-base font-semibold transition ${
                  completed ? "text-slate-400 line-through" : "text-slate-900"
                }`}
              >
                {title}
              </h3>
              <p
                className={`mt-1 text-sm leading-relaxed ${
                  completed ? "text-slate-400" : "text-slate-600"
                }`}
              >
                {description}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex shrink-0 items-center gap-1">
            <button
              onClick={() => onToggleImportant(id)}
              className={`rounded-lg p-1.5 transition ${
                important
                  ? "bg-amber-50 text-amber-500"
                  : "text-slate-400 hover:bg-slate-100 hover:text-amber-500"
              }`}
              aria-label={important ? "Remove from important" : "Mark as important"}
            >
              <Star className={`h-4 w-4 ${important ? "fill-amber-400" : ""}`} />
            </button>

            <button
              onClick={() => onDelete(id)}
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
              aria-label="Delete task"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Footer Metadata Badges */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
              categoryStyles[category] || "bg-slate-100 text-slate-700"
            }`}
          >
            {category}
          </span>

          <span
            className={`rounded-lg border px-2.5 py-0.5 text-xs font-semibold ${
              priorityStyles[priority]
            }`}
          >
            {priority}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <Calendar className="h-3.5 w-3.5 text-slate-400" />
          <span>{dueDate}</span>
        </div>
      </div>
    </div>
  );
}