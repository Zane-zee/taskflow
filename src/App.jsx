import { useState } from "react";
import { initialTasks } from "./data/initialTasks";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import DashboardStats from "./components/DashboardStats";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [activeView, setActiveView] = useState("dashboard");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Dashboard dynamic counts
  const counts = {
    total: tasks.length,
    completed: tasks.filter((t) => t.completed).length,
    pending: tasks.filter((t) => !t.completed).length,
    important: tasks.filter((t) => t.important).length,
  };

  // Handlers
  const handleAddTask = (newTask) => {
    setTasks([newTask, ...tasks]);
  };

  const handleToggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleToggleImportant = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, important: !task.important } : task
      )
    );
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleResetFilters = () => {
    setSelectedCategory("All");
    setStatusFilter("all");
    setSearchQuery("");
    if (activeView !== "dashboard") {
      setActiveView("all");
    }
  };

  // Sync sidebar navigation view with status filter
  const handleSidebarViewChange = (view) => {
    setActiveView(view);
    if (view === "pending" || view === "completed" || view === "important") {
      setStatusFilter(view);
    } else {
      setStatusFilter("all");
    }
  };

  // Filtered task list
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || task.category === selectedCategory;

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "completed" && task.completed) ||
      (statusFilter === "pending" && !task.completed) ||
      (statusFilter === "important" && task.important);

    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Dynamic Header Title
  const getPageTitle = () => {
    if (selectedCategory !== "All") return `${selectedCategory} Tasks`;
    const titles = {
      dashboard: "Dashboard Overview",
      all: "All Tasks",
      pending: "Pending Tasks",
      completed: "Completed Tasks",
      important: "Important Tasks",
    };
    return titles[activeView] || "TaskFlow";
  };

  const hasActiveFilters =
    selectedCategory !== "All" || statusFilter !== "all" || searchQuery.trim() !== "";

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <Sidebar
        activeView={activeView}
        setActiveView={handleSidebarViewChange}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        counts={counts}
      />

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col">
        <Navbar
          onOpenSidebar={() => setIsSidebarOpen(true)}
          onOpenForm={() => setIsFormOpen(true)}
          pageTitle={getPageTitle()}
        />

        <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-6 sm:px-8 sm:py-8">
          {/* Show Summary Stats on Dashboard View */}
          {activeView === "dashboard" && <DashboardStats counts={counts} />}

          {/* Search & Filter Toolbar */}
          <section className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <SearchBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
              />
            </div>

            <CategoryFilter
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              statusFilter={statusFilter}
              onStatusFilterChange={(val) => {
                setStatusFilter(val);
                if (val === "all" && activeView !== "dashboard") {
                  setActiveView("all");
                }
              }}
            />
          </section>

          {/* Task List Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-800">
              Tasks ({filteredTasks.length})
            </h2>
          </div>

          {/* Task Grid or Empty State */}
          <TaskList
            tasks={filteredTasks}
            onToggleComplete={handleToggleComplete}
            onToggleImportant={handleToggleImportant}
            onDelete={handleDeleteTask}
            onResetFilters={handleResetFilters}
            onOpenForm={() => setIsFormOpen(true)}
            hasActiveFilters={hasActiveFilters}
          />
        </main>
      </div>

      {/* Add Task Modal Form */}
      <TaskForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onAddTask={handleAddTask}
      />
    </div>
  );
}