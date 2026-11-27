import { Search, Bell, Plus } from "lucide-react";

function Topbar({
  title = "Dashboard",
  subtitle = "Welcome back! Here's your project overview.",
  searchQuery = "",
  onSearchChange,
  onNewProject,
}) {
  return (
    <header className="h-20 border-b border-white/10 bg-[#09090b]/80 backdrop-blur flex items-center justify-between gap-4 px-6 md:px-8 text-white">
      <div className="min-w-0">
        <h2 className="text-xl font-semibold tracking-tight text-white truncate">
          {title}
        </h2>
        <p className="text-sm text-zinc-400 truncate">{subtitle}</p>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <label className="flex items-center bg-[#18181b] border border-white/10 focus-within:border-orange-500/60 rounded-lg px-3 py-2 transition-colors">
          <Search size={17} className="text-zinc-500 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects"
            className="bg-transparent outline-none pl-2.5 text-sm text-white placeholder:text-zinc-500 w-36 sm:w-48"
          />
        </label>

        <button
          type="button"
          aria-label="Notifications"
          className="p-2.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
        >
          <Bell size={19} />
        </button>

        <button
          type="button"
          onClick={onNewProject}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
        >
          <Plus size={17} />
          <span>New Project</span>
        </button>

        <div
          title="IA"
          className="w-10 h-10 rounded-full bg-orange-500/20 border border-orange-500/30 text-orange-400 flex items-center justify-center text-sm font-bold shrink-0"
        >
          IA
        </div>
      </div>
    </header>
  );
}

export default Topbar;