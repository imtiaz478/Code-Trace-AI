import { useState } from "react";
import {
  ArrowLeft,
  User,
  Bell,
  Shield,
  Save,
  CheckCircle2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function Settings() {
  const navigate = useNavigate();

  const [name, setName] = useState("Imtiaz Alam");
  const [email, setEmail] = useState("imtiaz@example.com");
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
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
              Settings
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage your account and application preferences.
            </p>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="p-8">
        <div className="mx-auto max-w-4xl space-y-6">

          {/* Profile */}
          <div className="rounded-xl border border-white/10 bg-[#111114] p-6">
            <div className="flex items-start gap-4">
              <div className="rounded-lg bg-orange-500/10 p-3">
                <User
                  size={22}
                  className="text-orange-400"
                />
              </div>

              <div>
                <h2 className="font-semibold">
                  Profile
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Update your personal information.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Full Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none focus:border-orange-500/50"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Email
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none focus:border-orange-500/50"
                />
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="rounded-xl border border-white/10 bg-[#111114] p-6">
            <div className="flex items-start gap-4">
              <div className="rounded-lg bg-orange-500/10 p-3">
                <Bell
                  size={22}
                  className="text-orange-400"
                />
              </div>

              <div>
                <h2 className="font-semibold">
                  Notifications
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Control how CodeTrace AI notifies you.
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-5">

              {/* Notification */}
              <div className="flex items-center justify-between gap-5">
                <div>
                  <p className="text-sm font-medium">
                    Analysis Notifications
                  </p>

                  <p className="mt-1 text-xs text-gray-600">
                    Get notified when project analysis is completed.
                  </p>
                </div>

                <button
                  onClick={() =>
                    setNotifications(!notifications)
                  }
                  className={`relative h-6 w-11 rounded-full transition ${
                    notifications
                      ? "bg-orange-500"
                      : "bg-white/10"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                      notifications
                        ? "left-6"
                        : "left-1"
                    }`}
                  />
                </button>
              </div>

              {/* Email */}
              <div className="flex items-center justify-between gap-5">
                <div>
                  <p className="text-sm font-medium">
                    Email Alerts
                  </p>

                  <p className="mt-1 text-xs text-gray-600">
                    Receive important project alerts by email.
                  </p>
                </div>

                <button
                  onClick={() =>
                    setEmailAlerts(!emailAlerts)
                  }
                  className={`relative h-6 w-11 rounded-full transition ${
                    emailAlerts
                      ? "bg-orange-500"
                      : "bg-white/10"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                      emailAlerts
                        ? "left-6"
                        : "left-1"
                    }`}
                  />
                </button>
              </div>

            </div>
          </div>

          {/* Security */}
          <div className="rounded-xl border border-white/10 bg-[#111114] p-6">
            <div className="flex items-start gap-4">
              <div className="rounded-lg bg-orange-500/10 p-3">
                <Shield
                  size={22}
                  className="text-orange-400"
                />
              </div>

              <div>
                <h2 className="font-semibold">
                  Security
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Manage your account security.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col justify-between gap-4 rounded-lg border border-white/10 bg-[#09090b] p-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-medium">
                  Password
                </p>

                <p className="mt-1 text-xs text-gray-600">
                  Last changed recently
                </p>
              </div>

              <button className="rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-300 transition hover:bg-white/5">
                Change Password
              </button>
            </div>
          </div>

          {/* Save */}
          <div className="flex items-center justify-end gap-4">
            {saved && (
              <div className="flex items-center gap-2 text-sm text-green-400">
                <CheckCircle2 size={17} />
                Settings saved
              </div>
            )}

            <button
              onClick={handleSave}
              className="flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-medium text-black transition hover:bg-orange-400"
            >
              <Save size={18} />
              Save Changes
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Settings;