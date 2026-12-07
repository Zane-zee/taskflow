import { Menu, Plus } from "lucide-react";

export default function Navbar({ onOpenSidebar, onOpenForm, pageTitle }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-xs sm:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenSidebar}
          className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-lg font-bold text-slate-900 sm:text-xl">
            {pageTitle}
          </h1>
        </div>
      </div>

      <button
        onClick={onOpenForm}
        className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-700 active:scale-[0.99]"
      >
        <Plus className="h-4 w-4" />
        <span>New Task</span>
      </button>
    </header>
  );
}