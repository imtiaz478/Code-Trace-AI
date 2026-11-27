import {
  ArrowLeft,
  FolderGit2,
  FileCode2,
  ClipboardCheck,
  GitBranch,
  ShieldAlert,
  CheckCircle2,
  Clock3,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function ProjectDetails() {
  const navigate = useNavigate();

  const stats = [
    {
      title: "Total Files",
      value: "45",
      icon: FileCode2,
      description: "Source files scanned",
    },
    {
      title: "Requirements",
      value: "24",
      icon: ClipboardCheck,
      description: "12 implemented",
    },
    {
      title: "Dependencies",
      value: "86",
      icon: GitBranch,
      description: "Across 45 files",
    },
    {
      title: "Impact Risks",
      value: "7",
      icon: ShieldAlert,
      description: "3 high risk",
    },
  ];

  const analyses = [
    {
      title: "Requirement Analysis",
      description:
        "Check whether software requirements are implemented in the codebase.",
      status: "Completed",
      icon: ClipboardCheck,
      path: "/requirements",
    },
    {
      title: "Dependency Analysis",
      description:
        "Visualize relationships between files, modules and services.",
      status: "Completed",
      icon: GitBranch,
      path: "/dependencies",
    },
    {
      title: "Impact Analysis",
      description:
        "Find which modules may be affected when a file is changed.",
      status: "Ready",
      icon: ShieldAlert,
      path: "/impact",
    },
  ];

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      {/* Header */}
      <div className="border-b border-white/10 bg-[#111114]">
        <div className="flex items-center justify-between px-8 py-5">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/projects")}
              className="rounded-lg border border-white/10 p-2 text-gray-400 transition hover:bg-white/5 hover:text-white"
            >
              <ArrowLeft size={20} />
            </button>

            <div>
              <div className="flex items-center gap-3">
                <FolderGit2
                  size={24}
                  className="text-orange-400"
                />

                <h1 className="text-xl font-semibold">
                  E-Commerce Platform
                </h1>
              </div>

              <p className="mt-1 text-sm text-gray-500">
                JavaScript · 45 files · Last analyzed 2 hours ago
              </p>
            </div>
          </div>

          <span className="rounded-full bg-green-500/10 px-4 py-2 text-xs font-medium text-green-400">
            Analysis Complete
          </span>
        </div>
      </div>

      {/* Main */}
      <div className="p-8">
        <div className="mx-auto max-w-7xl">

          {/* Project Info */}
          <div className="mb-6 rounded-xl border border-white/10 bg-[#111114] p-6">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
              <div>
                <p className="text-sm text-gray-500">
                  Project Overview
                </p>

                <h2 className="mt-2 text-2xl font-semibold">
                  E-Commerce Platform
                </h2>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
                  AI-powered analysis of your codebase to understand
                  requirements, dependencies and potential change impacts.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => navigate("/requirements")}
                  className="rounded-lg border border-white/10 px-4 py-2.5 text-sm text-gray-300 transition hover:bg-white/5"
                >
                  Requirements
                </button>

                <button
                  onClick={() => navigate("/impact")}
                  className="rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-medium text-black transition hover:bg-orange-400"
                >
                  Analyze Impact
                </button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-xl border border-white/10 bg-[#111114] p-5"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-gray-500">
                        {stat.title}
                      </p>

                      <p className="mt-2 text-3xl font-semibold">
                        {stat.value}
                      </p>
                    </div>

                    <div className="rounded-lg bg-orange-500/10 p-2.5">
                      <Icon
                        size={20}
                        className="text-orange-400"
                      />
                    </div>
                  </div>

                  <p className="mt-3 text-xs text-gray-600">
                    {stat.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Analysis Section */}
          <div className="mt-6">
            <div className="mb-4">
              <h2 className="text-lg font-semibold">
                Project Analysis
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Explore different analysis tools for this project.
              </p>
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              {analyses.map((analysis) => {
                const Icon = analysis.icon;

                return (
                  <div
                    key={analysis.title}
                    className="rounded-xl border border-white/10 bg-[#111114] p-6 transition hover:border-orange-500/30"
                  >
                    <div className="flex items-start justify-between">
                      <div className="rounded-lg bg-orange-500/10 p-3">
                        <Icon
                          size={23}
                          className="text-orange-400"
                        />
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-xs ${
                          analysis.status === "Completed"
                            ? "bg-green-500/10 text-green-400"
                            : "bg-orange-500/10 text-orange-400"
                        }`}
                      >
                        {analysis.status}
                      </span>
                    </div>

                    <h3 className="mt-5 font-semibold">
                      {analysis.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-500">
                      {analysis.description}
                    </p>

                    <button
                      onClick={() => navigate(analysis.path)}
                      className="mt-5 flex items-center gap-2 text-sm font-medium text-orange-400 transition hover:text-orange-300"
                    >
                      Open Analysis
                      <ArrowRight size={16} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Analysis Health */}
          <div className="mt-6 grid gap-6 lg:grid-cols-2">

            {/* Health */}
            <div className="rounded-xl border border-white/10 bg-[#111114] p-6">
              <h2 className="font-semibold">
                Codebase Health
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Current project analysis summary
              </p>

              <div className="mt-6">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm text-gray-400">
                    Overall Health
                  </span>

                  <span className="font-semibold text-green-400">
                    82%
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-green-500"
                    style={{ width: "82%" }}
                  />
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <CheckCircle2
                      size={18}
                      className="text-green-400"
                    />

                    <span className="text-sm text-gray-400">
                      Requirements
                    </span>
                  </div>

                  <span className="text-sm text-green-400">
                    Good
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <CheckCircle2
                      size={18}
                      className="text-green-400"
                    />

                    <span className="text-sm text-gray-400">
                      Dependencies
                    </span>
                  </div>

                  <span className="text-sm text-green-400">
                    Good
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <AlertTriangle
                      size={18}
                      className="text-yellow-400"
                    />

                    <span className="text-sm text-gray-400">
                      Impact Risks
                    </span>
                  </div>

                  <span className="text-sm text-yellow-400">
                    Attention
                  </span>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="rounded-xl border border-white/10 bg-[#111114] p-6">
              <h2 className="font-semibold">
                Recent Analysis
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Latest analysis activity
              </p>

              <div className="mt-6 space-y-5">
                <div className="flex gap-4">
                  <div className="mt-1 rounded-full bg-green-500/10 p-2">
                    <CheckCircle2
                      size={16}
                      className="text-green-400"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-medium">
                      Requirement analysis completed
                    </p>

                    <p className="mt-1 text-xs text-gray-600">
                      24 requirements analyzed · 2 hours ago
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="mt-1 rounded-full bg-orange-500/10 p-2">
                    <GitBranch
                      size={16}
                      className="text-orange-400"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-medium">
                      Dependency graph generated
                    </p>

                    <p className="mt-1 text-xs text-gray-600">
                      86 dependencies detected · 3 hours ago
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="mt-1 rounded-full bg-yellow-500/10 p-2">
                    <Clock3
                      size={16}
                      className="text-yellow-400"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-medium">
                      Impact analysis ready
                    </p>

                    <p className="mt-1 text-xs text-gray-600">
                      7 potential risks detected · 3 hours ago
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ProjectDetails;