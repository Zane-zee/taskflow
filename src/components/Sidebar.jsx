import {
  LayoutDashboard,
  ListTodo,
  Clock,
  CheckCircle2,
  Star,
  FolderKanban,
  X,
  CheckSquare,
} from "lucide-react";
import { CATEGORIES } from "../data/initialTasks";

export default function Sidebar({
  activeView,
  setActiveView,
  selectedCategory,
  setSelectedCategory,
  isOpen,
  onClose,
  counts,
}) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, count: counts.total },
    { id: "all", label: "All Tasks", icon: ListTodo, count: counts.total },
    { id: "pending", label: "Pending", icon: Clock, count: counts.pending },
    { id: "completed", label: "Completed", icon: CheckCircle2, count: counts.completed },
    { id: "important", label: "Important", icon: Star, count: counts.important },
  ];

  const handleNavClick = (viewId) => {
    setActiveView(viewId);
    setSelectedCategory("All");
    onClose();
  };

  const handleCategoryClick = (category) => {
    setActiveView("all");
    setSelectedCategory(category);
    onClose();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-xs lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Drawer / Fixed Panel */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between border-b border-slate-100 px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
              <CheckSquare className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              Task<span className="text-indigo-600">Flow</span>
            </span>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Main Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-2 px-3 text-xs font-semibold tracking-wider text-slate-400 uppercase">
            Menu
          </p>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                activeView === item.id && selectedCategory === "All";

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon
                      className={`h-4 w-4 ${
                        isActive ? "text-indigo-600" : "text-slate-400"
                      }`}
                    />
                    {item.label}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                      isActive
                        ? "bg-indigo-100 text-indigo-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {item.count}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Categories Section */}
          <div className="mt-8">
            <div className="mb-2 flex items-center gap-2 px-3">
              <FolderKanban className="h-3.5 w-3.5 text-slate-400" />
              <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Categories
              </p>
            </div>
            <div className="space-y-1">
              {CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                const dotColors = {
                  Personal: "bg-emerald-500",
                  School: "bg-indigo-500",
                  Work: "bg-amber-500",
                  Others: "bg-slate-400",
                };

                return (
                  <button
                    key={category}
                    onClick={() => handleCategoryClick(category)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                      isSelected
                        ? "bg-slate-100 text-slate-900"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${dotColors[category]}`}
                    />
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="border-t border-slate-100 p-4">
          <div className="rounded-xl bg-slate-50 p-3.5">
            <p className="text-xs font-semibold text-slate-700">Workspace</p>
            <p className="mt-0.5 text-xs text-slate-500">
              Stay organized and hit every deadline.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}