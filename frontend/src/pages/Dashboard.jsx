import {
  FolderKanban,
  FileCheck,
  AlertTriangle,
  Network,
  Plus,
  ArrowUpRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import StatsCard from "../components/dashboard/StatsCard";

function Dashboard() {
  const navigate = useNavigate();

  const stats = [
    {
      title: "Total Projects",
      value: "08",
      description: "Projects analyzed",
      icon: FolderKanban,
    },
    {
      title: "Requirements",
      value: "124",
      description: "Total requirements",
      icon: FileCheck,
    },
    {
      title: "Missing Requirements",
      value: "12",
      description: "Need implementation",
      icon: AlertTriangle,
    },
    {
      title: "Dependencies",
      value: "86",
      description: "Detected relationships",
      icon: Network,
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#09090b] text-white overflow-x-hidden">
      <Sidebar />

      <main className="flex-1 min-w-0 flex flex-col">
        <Topbar />

        <div className="p-6 md:p-8 max-w-full">
          {/* Header Row */}
          <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
            <div className="min-w-0">
              <h2 className="text-2xl font-bold tracking-tight text-white">
                Overview
              </h2>
              <p className="text-zinc-400 text-sm mt-1">
                Monitor your codebase and requirements.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/upload")}
              className="shrink-0 flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-medium px-4 py-2.5 rounded-lg text-sm transition-colors cursor-pointer"
            >
              <Plus size={18} />
              Create Project
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">
            {stats.map((item) => (
              <div key={item.title} className="min-w-0">
                <StatsCard
                  title={item.title}
                  value={item.value}
                  description={item.description}
                  icon={item.icon}
                />
              </div>
            ))}
          </div>

          {/* Recent Projects Section */}
          <section className="bg-[#111114] border border-white/10 rounded-xl p-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-semibold text-white">
                  Recent Projects
                </h3>
                <p className="text-sm text-zinc-400 mt-0.5">
                  Your recently analyzed codebases
                </p>
              </div>
            </div>

            <div className="border border-dashed border-white/15 rounded-xl py-16 px-6 flex flex-col items-center text-center">
              <FolderKanban size={40} className="text-zinc-600 mb-4" />

              <h4 className="text-lg font-medium text-white">
                No projects yet
              </h4>

              <p className="text-sm text-zinc-400 mt-2 mb-5 max-w-md">
                Upload your first project to start analyzing your code.
              </p>

              <button
                type="button"
                onClick={() => navigate("/upload")}
                className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-medium px-4 py-2.5 rounded-lg text-sm transition-colors cursor-pointer"
              >
                <Plus size={17} />
                Upload Project
                <ArrowUpRight size={16} />
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;