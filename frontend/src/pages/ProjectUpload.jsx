import { useState } from "react";
import {
  Upload,
  FileArchive,
  X,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function ProjectUpload() {
  const navigate = useNavigate();

  const [projectName, setProjectName] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFile = (file) => {
    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".zip")) {
      alert("Only ZIP files are allowed.");
      return;
    }

    setSelectedFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);

    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!projectName.trim()) {
      alert("Please enter a project name.");
      return;
    }

    if (!selectedFile) {
      alert("Please upload a ZIP file.");
      return;
    }

    alert("Project created successfully!");

    navigate("/projects");
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      {/* Header */}
      <div className="border-b border-white/10 bg-[#111114]">
        <div className="flex items-center gap-4 px-8 py-5">
          <button
            onClick={() => navigate("/")}
            className="rounded-lg border border-white/10 p-2 text-gray-400 transition hover:bg-white/5 hover:text-white"
          >
            <ArrowLeft size={20} />
          </button>

          <div>
            <h1 className="text-xl font-semibold">
              Create New Project
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Upload your codebase and start analyzing it with CodeTrace AI.
            </p>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="p-8">
        <div className="mx-auto max-w-3xl">
          <form onSubmit={handleSubmit}>

            {/* Project Name */}
            <div className="rounded-xl border border-white/10 bg-[#111114] p-6">
              <h2 className="text-lg font-semibold">
                Project Information
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Give your project a name before uploading the codebase.
              </p>

              <div className="mt-6">
                <label className="mb-2 block text-sm text-gray-400">
                  Project Name
                </label>

                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="e.g. E-Commerce Platform"
                  className="w-full rounded-lg border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-orange-500/50"
                />
              </div>
            </div>

            {/* Upload */}
            <div className="mt-6 rounded-xl border border-white/10 bg-[#111114] p-6">
              <h2 className="text-lg font-semibold">
                Upload Codebase
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Upload your project as a ZIP file.
              </p>

              {!selectedFile ? (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragActive(true);
                  }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={handleDrop}
                  className={`mt-6 rounded-xl border-2 border-dashed p-12 text-center transition ${
                    dragActive
                      ? "border-orange-500 bg-orange-500/5"
                      : "border-white/10 hover:border-white/20"
                  }`}
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-500/10">
                    <Upload
                      size={28}
                      className="text-orange-400"
                    />
                  </div>

                  <h3 className="mt-5 font-medium">
                    Drop your ZIP file here
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    or choose a file from your computer
                  </p>

                  <label className="mt-5 inline-block cursor-pointer rounded-lg bg-orange-500 px-5 py-3 text-sm font-medium text-black transition hover:bg-orange-400">
                    Choose ZIP File

                    <input
                      type="file"
                      accept=".zip"
                      className="hidden"
                      onChange={(e) =>
                        handleFile(e.target.files[0])
                      }
                    />
                  </label>

                  <p className="mt-4 text-xs text-gray-600">
                    Maximum file size: 50 MB
                  </p>
                </div>
              ) : (
                <div className="mt-6 rounded-xl border border-orange-500/20 bg-orange-500/5 p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="rounded-lg bg-orange-500/10 p-3">
                        <FileArchive
                          size={24}
                          className="text-orange-400"
                        />
                      </div>

                      <div>
                        <p className="font-medium">
                          {selectedFile.name}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedFile(null)}
                      className="rounded-lg p-2 text-gray-500 hover:bg-white/5 hover:text-white"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-xs text-green-400">
                    <CheckCircle2 size={16} />
                    ZIP file selected successfully
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => navigate("/projects")}
                className="rounded-lg border border-white/10 px-5 py-3 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="rounded-lg bg-orange-500 px-6 py-3 text-sm font-medium text-black transition hover:bg-orange-400"
              >
                Create Project
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}

export default ProjectUpload;