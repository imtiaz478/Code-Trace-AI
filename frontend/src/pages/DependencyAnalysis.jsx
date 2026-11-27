import { useState } from "react";
import {
  Network,
  Search,
  ArrowLeft,
  FileCode2,
  X,
} from "lucide-react";

import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Handle,
  Position,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

const initialNodes = [
  {
    id: "1",
    type: "module",
    position: { x: 400, y: 50 },
    data: {
      label: "AuthController",
      type: "Controller",
      files: 1,
    },
  },

  {
    id: "2",
    type: "module",
    position: { x: 100, y: 220 },
    data: {
      label: "UserService",
      type: "Service",
      files: 3,
    },
  },

  {
    id: "3",
    type: "module",
    position: { x: 400, y: 220 },
    data: {
      label: "AuthMiddleware",
      type: "Middleware",
      files: 1,
    },
  },

  {
    id: "4",
    type: "module",
    position: { x: 700, y: 220 },
    data: {
      label: "UserModel",
      type: "Model",
      files: 1,
    },
  },

  {
    id: "5",
    type: "module",
    position: { x: 100, y: 420 },
    data: {
      label: "ProfileAPI",
      type: "API",
      files: 2,
    },
  },

  {
    id: "6",
    type: "module",
    position: { x: 400, y: 420 },
    data: {
      label: "OrderService",
      type: "Service",
      files: 4,
    },
  },

  {
    id: "7",
    type: "module",
    position: { x: 700, y: 420 },
    data: {
      label: "Dashboard",
      type: "Frontend",
      files: 5,
    },
  },
];

const initialEdges = [
  {
    id: "e1-2",
    source: "1",
    target: "2",
    animated: true,
  },

  {
    id: "e1-3",
    source: "1",
    target: "3",
    animated: true,
  },

  {
    id: "e1-4",
    source: "1",
    target: "4",
    animated: true,
  },

  {
    id: "e2-5",
    source: "2",
    target: "5",
  },

  {
    id: "e2-6",
    source: "2",
    target: "6",
  },

  {
    id: "e3-7",
    source: "3",
    target: "7",
  },

  {
    id: "e4-7",
    source: "4",
    target: "7",
  },

  {
    id: "e6-7",
    source: "6",
    target: "7",
  },
];

function ModuleNode({ data }) {
  return (
    <div className="bg-[#18181b] border border-white/15 rounded-xl px-5 py-4 min-w-[190px] shadow-xl">

      <Handle
        type="target"
        position={Position.Top}
        className="!bg-orange-500"
      />

      <div className="flex items-center gap-3">

        <div className="bg-orange-500/10 text-orange-400 p-2 rounded-lg">
          <FileCode2 size={18} />
        </div>

        <div>
          <p className="text-sm font-semibold text-white">
            {data.label}
          </p>

          <p className="text-xs text-gray-500 mt-1">
            {data.type}
          </p>
        </div>

      </div>

      <div className="mt-3 text-xs text-gray-500">
        {data.files} file{data.files !== 1 ? "s" : ""}
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-orange-500"
      />

    </div>
  );
}

const nodeTypes = {
  module: ModuleNode,
};

function DependencyAnalysis() {
  const [nodes] = useState(initialNodes);
  const [edges] = useState(initialEdges);

  const [search, setSearch] = useState("");
  const [selectedNode, setSelectedNode] = useState(null);

  const filteredNodes = nodes.filter((node) =>
    node.data.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="h-screen bg-[#09090b] text-white flex flex-col">

      {/* Header */}

      <div className="h-20 border-b border-white/10 flex items-center justify-between px-7">

        <div className="flex items-center gap-4">

          <button
            onClick={() => window.history.back()}
            className="text-gray-400 hover:text-white"
          >
            <ArrowLeft size={20} />
          </button>

          <div className="bg-orange-500/10 text-orange-400 p-2.5 rounded-lg">
            <Network size={21} />
          </div>

          <div>
            <h1 className="text-lg font-semibold">
              Dependency Analysis
            </h1>

            <p className="text-xs text-gray-500">
              E-Commerce Platform
            </p>
          </div>

        </div>

        <div className="flex items-center gap-4">

          <div className="flex items-center gap-2 bg-[#111114] border border-white/10 rounded-lg px-3 py-2">

            <Search size={16} className="text-gray-500" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search modules..."
              className="bg-transparent outline-none text-sm w-48"
            />

          </div>

          <div className="text-xs text-gray-500">
            {nodes.length} Modules
          </div>

          <div className="text-xs text-gray-500">
            {edges.length} Dependencies
          </div>

        </div>

      </div>

      {/* Main */}

      <div className="flex flex-1 min-h-0">

        {/* Graph */}

        <div className="flex-1">

          <ReactFlow
            nodes={filteredNodes}
            edges={edges}
            nodeTypes={nodeTypes}
            fitView
            onNodeClick={(event, node) => {
              setSelectedNode(node);
            }}
            proOptions={{ hideAttribution: true }}
          >

            <Background color="#27272a" gap={25} />

            <Controls />

            <MiniMap
              nodeColor="#f97316"
              maskColor="rgba(9, 9, 11, 0.7)"
            />

          </ReactFlow>

        </div>

        {/* Right Panel */}

        <div className="w-80 bg-[#111114] border-l border-white/10 p-6">

          {!selectedNode ? (
            <div className="h-full flex flex-col items-center justify-center text-center">

              <Network
                size={40}
                className="text-gray-700 mb-4"
              />

              <h2 className="font-semibold mb-2">
                Select a Module
              </h2>

              <p className="text-sm text-gray-500">
                Click a module in the graph to view its dependency information.
              </p>

            </div>
          ) : (

            <div>

              <div className="flex justify-between items-start mb-7">

                <div className="flex items-center gap-3">

                  <div className="bg-orange-500/10 text-orange-400 p-3 rounded-lg">
                    <FileCode2 size={22} />
                  </div>

                  <div>
                    <h2 className="font-semibold">
                      {selectedNode.data.label}
                    </h2>

                    <p className="text-xs text-gray-500">
                      {selectedNode.data.type}
                    </p>
                  </div>

                </div>

                <button
                  onClick={() => setSelectedNode(null)}
                  className="text-gray-500 hover:text-white"
                >
                  <X size={18} />
                </button>

              </div>

              <div className="space-y-4">

                <div className="bg-[#09090b] border border-white/10 rounded-lg p-4">

                  <p className="text-xs text-gray-500 mb-1">
                    Files
                  </p>

                  <p className="text-lg font-semibold">
                    {selectedNode.data.files}
                  </p>

                </div>

                <div className="bg-[#09090b] border border-white/10 rounded-lg p-4">

                  <p className="text-xs text-gray-500 mb-1">
                    Module Type
                  </p>

                  <p className="text-sm font-medium">
                    {selectedNode.data.type}
                  </p>

                </div>

                <div className="bg-[#09090b] border border-white/10 rounded-lg p-4">

                  <p className="text-xs text-gray-500 mb-1">
                    Dependency Status
                  </p>

                  <p className="text-sm text-green-400">
                    ● Connected
                  </p>

                </div>

              </div>

              <button className="w-full mt-7 border border-white/10 hover:border-orange-500/50 rounded-lg py-3 text-sm transition">
                View Source Files
              </button>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default DependencyAnalysis;