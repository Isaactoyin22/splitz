// app/dashboard/page.tsx
import Link from "next/link";
import { Settings } from "lucide-react"; // We'll install lucide-react for beautiful icons

export default function Dashboard() {
  // Mock data (same as before)
  const projects = [
    {
      id: 1,
      name: "Website Redesign",
      status: "ongoing",
      members: 4,
      progress: 65,
    },
    {
      id: 2,
      name: "Mobile App v2",
      status: "pending",
      members: 3,
      progress: 0,
    },
    {
      id: 3,
      name: "Q4 Marketing Campaign",
      status: "completed",
      members: 6,
      progress: 100,
    },
    {
      id: 4,
      name: "Internal HR Portal",
      status: "ongoing",
      members: 2,
      progress: 30,
    },
    {
      id: 5,
      name: "Client Onboarding Flow",
      status: "pending",
      members: 5,
      progress: 0,
    },
  ];

  const statusConfig = {
    ongoing: { color: "bg-yellow-100 text-yellow-800", label: "Ongoing" },
    pending: { color: "bg-gray-100 text-gray-800", label: "Pending" },
    completed: { color: "bg-green-100 text-green-800", label: "Completed" },
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b">
          <h1 className="text-2xl font-bold text-indigo-600">Splitz</h1>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-6 space-y-1">
          <Link
            href="/dashboard"
            className="flex items-center px-4 py-3 bg-indigo-50 text-indigo-700 font-medium rounded-lg"
          >
            <span>All Projects</span>
          </Link>
          <Link
            href="/dashboard?filter=ongoing"
            className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition"
          >
            <span>Ongoing</span>
          </Link>
          <Link
            href="/dashboard?filter=pending"
            className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition"
          >
            <span>Pending</span>
          </Link>
          <Link
            href="/dashboard?filter=completed"
            className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition"
          >
            <span>Completed</span>
          </Link>
          <Link
            href="/chat"
            className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition mt-8"
          >
            <span>Chat Rooms</span>
          </Link>
        </nav>

        {/* Settings at the bottom */}
        <div className="p-4 border-t">
          <Link
            href="/settings"
            className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-lg transition"
          >
            <Settings className="w-5 h-5" />
            <span className="font-medium">Settings</span>
          </Link>
        </div>
      </aside>

      {/* Main Content (unchanged) */}
      <main className="flex-1 p-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            All Projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => {
              const config =
                statusConfig[project.status as keyof typeof statusConfig];
              return (
                <div
                  key={project.id}
                  className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition"
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-semibold text-gray-800">
                      {project.name}
                    </h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${config.color}`}
                    >
                      {config.label}
                    </span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-gray-600">
                      <span className="mr-2">Team members</span>
                      <span className="font-medium">{project.members}</span>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Progress</span>
                        <span>{project.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all ${
                            project.status === "completed"
                              ? "bg-green-500"
                              : project.status === "ongoing"
                                ? "bg-yellow-500"
                                : "bg-gray-400"
                          }`}
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 flex gap-3">
                    <button className="flex-1 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition">
                      Open
                    </button>
                    <button className="flex-1 border border-gray-300 py-2 rounded hover:bg-gray-50 transition">
                      Chat
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
