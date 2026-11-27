import { useState } from "react";
import {
  Search,
  Plus,
  FolderGit2,
  FileCode2,
  ClipboardCheck,
  GitBranch,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function MyProjects() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const projects = [
    {
      id: 1,
      name: "E-Commerce Platform",
      language: "JavaScript",
      files: 45,
      requirements: 24,
      dependencies: 86,
      status: "Completed",
      updated: "2 hours ago",
    },
    {
      id: 2,
      name: "Health Insurance System",
      language: "Python",
      files: 32,
      requirements: 18,
      dependencies: 54,
      status: "Processing",
      updated: "5 hours ago",
    },
    {
      id: 3,
      name: "Chat Application",
      language: "JavaScript",
      files: 28,
      requirements: 15,
      dependencies: 42,
      status: "Completed",
      updated: "1 day ago",
    },
  ];

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      {/* Header */}
      <div className="border-b border-white/10 bg-[#111114]">
        <div className="flex items-center justify-between px-8 py-5">
          <div>
            <h1 className="text-xl font-semibold">
              My Projects
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage and analyze your codebase projects.
            </p>
          </div>

          <button
            onClick={() => navigate("/upload")}
            className="flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-medium text-black transition hover:bg-orange-400"
          >
            <Plus size={18} />
            New Project
          </button>
        </div>
      </div>

      {/* Main */}
      <div className="p-8">
        <div className="mx-auto max-w-7xl">

          {/* Search */}
          <div className="relative mb-6 max-w-md">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#111114] py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-gray-600 focus:border-orange-500/50"
            />
          </div>

          {/* Projects */}
          {filteredProjects.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/10 bg-[#111114] py-16 text-center">
              <FolderGit2
                size={40}
                className="mx-auto text-gray-600"
              />

              <h3 className="mt-4 font-semibold">
                No projects found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Try a different search term.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="group rounded-xl border border-white/10 bg-[#111114] p-6 transition hover:border-orange-500/30"
                >
                  {/* Top */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-orange-500/10 p-3">
                        <FolderGit2
                          size={23}
                          className="text-orange-400"
                        />
                      </div>

                      <div>
                        <h2 className="font-semibold">
                          {project.name}
                        </h2>

                        <p className="mt-1 text-xs text-gray-500">
                          {project.language}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs ${
                        project.status === "Completed"
                          ? "bg-green-500/10 text-green-400"
                          : "bg-yellow-500/10 text-yellow-400"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  {/* Stats */}
                  <div className="mt-6 grid grid-cols-3 gap-3">
                    <div className="rounded-lg bg-[#09090b] p-3">
                      <FileCode2
                        size={17}
                        className="text-gray-500"
                      />

                      <p className="mt-2 text-lg font-semibold">
                        {project.files}
                      </p>

                      <p className="text-xs text-gray-600">
                        Files
                      </p>
                    </div>

                    <div className="rounded-lg bg-[#09090b] p-3">
                      <ClipboardCheck
                        size={17}
                        className="text-gray-500"
                      />

                      <p className="mt-2 text-lg font-semibold">
                        {project.requirements}
                      </p>

                      <p className="text-xs text-gray-600">
                        Requirements
                      </p>
                    </div>

                    <div className="rounded-lg bg-[#09090b] p-3">
                      <GitBranch
                        size={17}
                        className="text-gray-500"
                      />

                      <p className="mt-2 text-lg font-semibold">
                        {project.dependencies}
                      </p>

                      <p className="text-xs text-gray-600">
                        Dependencies
                      </p>
                    </div>
                  </div>

                  {/* Bottom */}
                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-xs text-gray-600">
                      Updated {project.updated}
                    </span>

                    <button
                      onClick={() =>
                        navigate(`/projects/${project.id}`)
                      }
                      className="flex items-center gap-2 text-sm font-medium text-orange-400 transition hover:text-orange-300"
                    >
                      Open Project
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default MyProjects;