import { useState } from "react";
import {
  Search,
  ArrowLeft,
  GitBranch,
  AlertTriangle,
  CheckCircle2,
  FileCode2,
  ShieldAlert,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function ImpactAnalysis() {
  const navigate = useNavigate();

  const [selectedFile, setSelectedFile] = useState("");
  const [search, setSearch] = useState("");
  const [showResult, setShowResult] = useState(false);

  const files = [
    {
      name: "UserModel",
      path: "models/UserModel.js",
      type: "Model",
    },
    {
      name: "UserService",
      path: "services/UserService.js",
      type: "Service",
    },
    {
      name: "AuthController",
      path: "controllers/AuthController.js",
      type: "Controller",
    },
    {
      name: "OrderService",
      path: "services/OrderService.js",
      type: "Service",
    },
    {
      name: "AuthMiddleware",
      path: "middleware/AuthMiddleware.js",
      type: "Middleware",
    },
    {
      name: "ProfileAPI",
      path: "api/ProfileAPI.js",
      type: "API",
    },
  ];

  const filteredFiles = files.filter(
    (file) =>
      file.name.toLowerCase().includes(search.toLowerCase()) ||
      file.path.toLowerCase().includes(search.toLowerCase())
  );

  const impactData = {
    UserModel: {
      risk: "High",
      riskColor: "text-red-400",
      riskBg: "bg-red-500/10",
      description:
        "Changes to UserModel may affect authentication, profile management and dashboard functionality.",
      direct: [
        "UserService",
        "AuthController",
        "ProfileAPI",
      ],
      indirect: [
        "AuthMiddleware",
        "Dashboard",
        "OrderService",
      ],
    },

    UserService: {
      risk: "High",
      riskColor: "text-red-400",
      riskBg: "bg-red-500/10",
      description:
        "UserService is used by multiple authentication and profile-related modules.",
      direct: [
        "AuthController",
        "ProfileAPI",
        "OrderService",
      ],
      indirect: [
        "Dashboard",
        "AuthMiddleware",
      ],
    },

    AuthController: {
      risk: "Medium",
      riskColor: "text-yellow-400",
      riskBg: "bg-yellow-500/10",
      description:
        "Changes may affect login and registration related functionality.",
      direct: [
        "UserService",
        "AuthMiddleware",
      ],
      indirect: [
        "Dashboard",
        "ProfileAPI",
      ],
    },
  };

  const selectedImpact = impactData[selectedFile];

  const handleAnalyze = () => {
    if (!selectedFile) {
      alert("Please select a file first.");
      return;
    }

    setShowResult(true);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      {/* Header */}
      <div className="border-b border-white/10 bg-[#111114]">
        <div className="flex items-center justify-between px-8 py-5">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/")}
              className="rounded-lg border border-white/10 p-2 text-gray-400 transition hover:bg-white/5 hover:text-white"
            >
              <ArrowLeft size={20} />
            </button>

            <div>
              <h1 className="text-xl font-semibold">
                Impact Analysis
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Analyze how changing a module can affect your codebase
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-sm text-orange-400">
            E-Commerce Platform
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="p-8">
        <div className="mx-auto max-w-7xl">
          {/* Select File */}
          <div className="rounded-xl border border-white/10 bg-[#111114] p-6">
            <div className="mb-5">
              <h2 className="text-lg font-semibold">
                Select a Module
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Choose a file or module to analyze its potential impact.
              </p>
            </div>

            {/* Search */}
            <div className="relative mb-5">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
              />

              <input
                type="text"
                placeholder="Search files or modules..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#09090b] py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-gray-600 focus:border-orange-500/50"
              />
            </div>

            {/* File List */}
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {filteredFiles.map((file) => (
                <button
                  key={file.name}
                  onClick={() => setSelectedFile(file.name)}
                  className={`rounded-lg border p-4 text-left transition ${
                    selectedFile === file.name
                      ? "border-orange-500 bg-orange-500/10"
                      : "border-white/10 bg-[#09090b] hover:border-white/20"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-orange-500/10 p-2">
                      <FileCode2
                        size={20}
                        className="text-orange-400"
                      />
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-medium">
                        {file.name}
                      </h3>

                      <p className="mt-1 truncate text-xs text-gray-500">
                        {file.path}
                      </p>

                      <span className="mt-2 inline-block rounded-md bg-white/5 px-2 py-1 text-xs text-gray-400">
                        {file.type}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Analyze Button */}
            <div className="mt-6 flex justify-end">
              <button
                onClick={handleAnalyze}
                className="flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-medium text-black transition hover:bg-orange-400"
              >
                <GitBranch size={18} />
                Analyze Impact
              </button>
            </div>
          </div>

          {/* Result */}
          {showResult && selectedImpact && (
            <div className="mt-6 space-y-6">
              {/* Risk */}
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-[#111114] p-5">
                  <p className="text-sm text-gray-500">
                    Selected Module
                  </p>

                  <div className="mt-3 flex items-center gap-3">
                    <FileCode2
                      size={24}
                      className="text-orange-400"
                    />

                    <div>
                      <p className="font-semibold">
                        {selectedFile}
                      </p>

                      <p className="text-xs text-gray-500">
                        Code module
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#111114] p-5">
                  <p className="text-sm text-gray-500">
                    Risk Level
                  </p>

                  <div className="mt-3 flex items-center gap-3">
                    <div
                      className={`rounded-lg p-2 ${selectedImpact.riskBg}`}
                    >
                      <ShieldAlert
                        size={24}
                        className={selectedImpact.riskColor}
                      />
                    </div>

                    <p
                      className={`text-xl font-semibold ${selectedImpact.riskColor}`}
                    >
                      {selectedImpact.risk}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#111114] p-5">
                  <p className="text-sm text-gray-500">
                    Total Affected
                  </p>

                  <div className="mt-3 flex items-center gap-3">
                    <div className="rounded-lg bg-orange-500/10 p-2">
                      <GitBranch
                        size={24}
                        className="text-orange-400"
                      />
                    </div>

                    <p className="text-xl font-semibold">
                      {selectedImpact.direct.length +
                        selectedImpact.indirect.length}
                    </p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="rounded-xl border border-orange-500/20 bg-orange-500/5 p-5">
                <div className="flex gap-3">
                  <AlertTriangle
                    size={20}
                    className="mt-0.5 shrink-0 text-orange-400"
                  />

                  <div>
                    <h3 className="font-medium text-orange-400">
                      Impact Summary
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-400">
                      {selectedImpact.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Affected Modules */}
              <div className="grid gap-6 lg:grid-cols-2">
                {/* Direct */}
                <div className="rounded-xl border border-white/10 bg-[#111114] p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="font-semibold">
                        Direct Dependencies
                      </h2>

                      <p className="mt-1 text-xs text-gray-500">
                        Modules directly connected to this file
                      </p>
                    </div>

                    <span className="rounded-full bg-orange-500/10 px-3 py-1 text-xs text-orange-400">
                      {selectedImpact.direct.length}
                    </span>
                  </div>

                  <div className="mt-5 space-y-3">
                    {selectedImpact.direct.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#09090b] p-3"
                      >
                        <CheckCircle2
                          size={18}
                          className="text-orange-400"
                        />

                        <span className="text-sm">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Indirect */}
                <div className="rounded-xl border border-white/10 bg-[#111114] p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="font-semibold">
                        Indirect Dependencies
                      </h2>

                      <p className="mt-1 text-xs text-gray-500">
                        Modules potentially affected through dependency chains
                      </p>
                    </div>

                    <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs text-red-400">
                      {selectedImpact.indirect.length}
                    </span>
                  </div>

                  <div className="mt-5 space-y-3">
                    {selectedImpact.indirect.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#09090b] p-3"
                      >
                        <AlertTriangle
                          size={18}
                          className="text-yellow-400"
                        />

                        <span className="text-sm">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Empty State */}
          {!showResult && (
            <div className="mt-6 rounded-xl border border-dashed border-white/10 bg-[#111114] py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-orange-500/10">
                <GitBranch
                  size={26}
                  className="text-orange-400"
                />
              </div>

              <h3 className="mt-4 font-semibold">
                No Impact Analysis Yet
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
                Select a module above and click "Analyze Impact" to see
                which parts of your codebase may be affected.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ImpactAnalysis;