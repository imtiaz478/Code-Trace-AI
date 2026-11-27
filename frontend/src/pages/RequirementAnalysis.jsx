
import { useState } from "react";
import {
  FileCheck,
  Plus,
  Search,
  CheckCircle2,
  AlertCircle,
  Clock,
  Trash2,
  X
} from "lucide-react";

function RequirementAnalysis() {
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const [requirements, setRequirements] = useState([
    {
      id: 1,
      title: "User Registration",
      description: "Users should be able to create an account.",
      status: "Implemented",
      file: "auth/register.py",
    },
    {
      id: 2,
      title: "User Login",
      description: "Users should be able to log in securely.",
      status: "Implemented",
      file: "auth/login.py",
    },
    {
      id: 3,
      title: "Password Reset",
      description: "Users should be able to reset forgotten passwords.",
      status: "Missing",
      file: "Not detected",
    },
    {
      id: 4,
      title: "Email Verification",
      description: "Verify user email after registration.",
      status: "Partial",
      file: "auth/register.py",
    },
  ]);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  const addRequirement = (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.description.trim()) {
      return;
    }

    const newRequirement = {
      id: Date.now(),
      title: formData.title,
      description: formData.description,
      status: "Pending",
      file: "Not analyzed",
    };

    setRequirements([...requirements, newRequirement]);

    setFormData({
      title: "",
      description: "",
    });

    setShowForm(false);
  };

  const deleteRequirement = (id) => {
    setRequirements(
      requirements.filter((item) => item.id !== id)
    );
  };

  const filteredRequirements = requirements.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const implemented = requirements.filter(
    (item) => item.status === "Implemented"
  ).length;

  const missing = requirements.filter(
    (item) => item.status === "Missing"
  ).length;

  const partial = requirements.filter(
    (item) => item.status === "Partial"
  ).length;

  const statusStyle = {
    Implemented: "text-green-400 bg-green-500/10",
    Missing: "text-red-400 bg-red-500/10",
    Partial: "text-yellow-400 bg-yellow-500/10",
    Pending: "text-blue-400 bg-blue-500/10",
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white p-8">

      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">
            Requirement Analysis
          </h1>
          <p className="text-gray-500 mt-2">
            Track your software requirements and implementation status.
          </p>
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 px-5 py-3 rounded-lg"
        >
          <Plus size={18} />
          Add Requirement
        </button>
      </div>

      <div className="grid grid-cols-3 gap-5 mb-8">

        <div className="bg-[#111114] border border-white/10 rounded-xl p-5">
          <CheckCircle2 className="text-green-400 mb-3" size={25} />
          <p className="text-gray-500 text-sm">Implemented</p>
          <h2 className="text-3xl font-bold mt-2">{implemented}</h2>
        </div>

        <div className="bg-[#111114] border border-white/10 rounded-xl p-5">
          <AlertCircle className="text-red-400 mb-3" size={25} />
          <p className="text-gray-500 text-sm">Missing</p>
          <h2 className="text-3xl font-bold mt-2">{missing}</h2>
        </div>

        <div className="bg-[#111114] border border-white/10 rounded-xl p-5">
          <Clock className="text-yellow-400 mb-3" size={25} />
          <p className="text-gray-500 text-sm">Partial</p>
          <h2 className="text-3xl font-bold mt-2">{partial}</h2>
        </div>

      </div>

      <div className="bg-[#111114] border border-white/10 rounded-xl p-6">

        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-lg font-semibold">
              All Requirements
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {requirements.length} total requirements
            </p>
          </div>

          <div className="flex items-center gap-2 bg-[#09090b] border border-white/10 rounded-lg px-3 py-2">
            <Search size={17} className="text-gray-500" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search requirements..."
              className="bg-transparent outline-none text-sm w-48"
            />
          </div>
        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-500 text-xs border-b border-white/10">
                <th className="py-4">REQUIREMENT</th>
                <th>DESCRIPTION</th>
                <th>STATUS</th>
                <th>RELATED FILE</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredRequirements.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-white/5 text-sm"
                >
                  <td className="py-5 font-medium">
                    {item.title}
                  </td>

                  <td className="text-gray-400 pr-4">
                    {item.description}
                  </td>

                  <td>
                    <span className={`px-3 py-1.5 rounded-full text-xs ${statusStyle[item.status]}`}>
                      {item.status}
                    </span>
                  </td>

                  <td className="text-gray-400">
                    {item.file}
                  </td>

                  <td>
                    <button
                      onClick={() => deleteRequirement(item.id)}
                      className="text-gray-500 hover:text-red-400"
                    >
                      <Trash2 size={17} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>

          {filteredRequirements.length === 0 && (
            <p className="text-center text-gray-500 py-10">
              No requirements found.
            </p>
          )}

        </div>

      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-5 z-50">

          <form
            onSubmit={addRequirement}
            className="bg-[#18181b] border border-white/10 rounded-xl p-7 w-full max-w-lg"
          >

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">
                Add New Requirement
              </h2>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="text-gray-400 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <label className="block text-sm mb-2">
              Requirement Title
            </label>

            <input
              value={formData.title}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  title: e.target.value,
                })
              }
              placeholder="e.g. User Authentication"
              className="w-full bg-[#09090b] border border-white/10 rounded-lg p-3 outline-none focus:border-orange-500 mb-5"
            />

            <label className="block text-sm mb-2">
              Description
            </label>

            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  description: e.target.value,
                })
              }
              placeholder="Describe the requirement..."
              rows="4"
              className="w-full bg-[#09090b] border border-white/10 rounded-lg p-3 outline-none focus:border-orange-500 mb-6 resize-none"
            />

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 py-3 rounded-lg font-medium"
            >
              Save Requirement
            </button>

          </form>

        </div>
      )}

    </div>
  );
}

export default RequirementAnalysis;
