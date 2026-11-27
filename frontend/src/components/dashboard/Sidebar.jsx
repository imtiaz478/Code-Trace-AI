import {
  LayoutDashboard,
  FolderKanban,
  FileCheck,
  Network,
  GitBranch,
  Settings,
  Code2,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function Sidebar({ activeTab = "Dashboard", onSelectTab }) {
  const navigate = useNavigate();

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "My Projects", icon: FolderKanban },
    { name: "Requirements", icon: FileCheck },
    { name: "Dependencies", icon: Network },
    { name: "Impact Analysis", icon: GitBranch },
  ];

  return (
    <aside className="w-64 shrink-0 min-h-screen bg-[#111114] border-r border-white/10 flex flex-col p-5 text-white">
      <div className="flex items-center gap-3 mb-10">
        <div className="bg-orange-500 text-white p-2 rounded-lg shrink-0">
          <Code2 size={22} />
        </div>
        <div className="min-w-0">
          <h1 className="text-lg font-bold tracking-tight truncate">
            CodeTrace AI
          </h1>
          <p className="text-xs text-zinc-400 truncate">
            Developer Intelligence
          </p>
        </div>
      </div>

      <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider px-2 mb-3">
        Workspace
      </p>

      <nav className="space-y-1.5">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.name;

          return (
            <button
              key={item.name}
              type="button"
              onClick={() => {
                onSelectTab?.(item.name);
                if (item.name === "Dashboard") navigate("/");
                if (item.name === "My Projects") navigate("/projects");
                if (item.name === "Requirements") navigate("/requirements");
                if (item.name === "Dependencies") navigate("/dependencies");
                if (item.name === "Impact Analysis") navigate("/impact");
                if (item.name === "Settings") navigate("/settings");
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                isActive
                  ? "bg-orange-500/15 text-orange-400"
                  : "text-zinc-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon size={18} className="shrink-0" />
              <span className="truncate">{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto pt-6 border-t border-white/10 space-y-1">
        <button
          type="button"
          onClick={() => {
            onSelectTab?.("Settings");
            navigate("/settings");
          }}
          className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors cursor-pointer ${
            activeTab === "Settings"
              ? "bg-orange-500/15 text-orange-400 font-medium"
              : "text-zinc-400 hover:bg-white/5 hover:text-white"
          }`}
        >
          <Settings size={18} className="shrink-0" />
          <span>Settings</span>
        </button>

        <button
          type="button"
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm text-zinc-400 hover:bg-red-500/10 hover:text-red-400 transition-colors cursor-pointer"
        >
          <LogOut size={18} className="shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;