import TaskCard from "./TaskCard";
import EmptyState from "./EmptyState";

export default function TaskList({
  tasks,
  onToggleComplete,
  onToggleImportant,
  onDelete,
  onResetFilters,
  onOpenForm,
  hasActiveFilters,
}) {
  if (tasks.length === 0) {
    return (
      <EmptyState
        onResetFilters={onResetFilters}
        onOpenForm={onOpenForm}
        hasActiveFilters={hasActiveFilters}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggleComplete={onToggleComplete}
          onToggleImportant={onToggleImportant}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}