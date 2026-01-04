import Link from "next/link";
import { Settings } from "lucide-react";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { logout } from "@/app/actions/logout";

export default async function Dashboard({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  // Fetch data from Supabase
  const { filter: rawFilter } = await searchParams;

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const allowedStatuses = ["ongoing", "pending", "completed"] as const;
  type Status = (typeof allowedStatuses)[number];

  const filter: Status | null =
    rawFilter && allowedStatuses.includes(rawFilter as Status)
      ? (rawFilter as Status)
      : null;

  let query = supabase
    .from("projects")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (filter) {
    query = query.eq("status", filter);
  }

  const { data: projects, error } = await query;
  if (error) {
    console.error("Supabase error:", error);
  }

  const statusConfig = {
    ongoing: { color: "bg-yellow-100 text-yellow-800", label: "Ongoing" },
    pending: { color: "bg-gray-100 text-gray-800", label: "Pending" },
    completed: { color: "bg-green-100 text-green-800", label: "Completed" },
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col">
        <div className="p-6 border-b">
          <h1 className="text-2xl font-bold text-indigo-600">Splitz</h1>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          <Link
            href="/dashboard"
            className={`flex items-center px-4 py-3 rounded-lg ${
              !filter
                ? "bg-indigo-50 text-indigo-700 font-medium"
                : "text-gray-700 hover:bg-gray-50"
            }`}
          >
            All Projects
          </Link>

          <Link
            href="/dashboard?filter=ongoing"
            className={`flex items-center px-4 py-3 rounded-lg ${
              filter === "ongoing"
                ? "bg-indigo-50 text-indigo-700 font-medium"
                : "text-gray-700 hover:bg-gray-50"
            }`}
          >
            Ongoing
          </Link>

          <Link
            href="/dashboard?filter=pending"
            className={`flex items-center px-4 py-3 rounded-lg ${
              filter === "pending"
                ? "bg-indigo-50 text-indigo-700 font-medium"
                : "text-gray-700 hover:bg-gray-50"
            }`}
          >
            Pending
          </Link>
          <Link
            href="/dashboard?filter=completed"
            className={`flex items-center px-4 py-3 rounded-lg ${
              filter === "completed"
                ? "bg-indigo-50 text-indigo-700 font-medium"
                : "text-gray-700 hover:bg-gray-50"
            }`}
          >
            Completed
          </Link>
          <Link
            href="/chat"
            className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition mt-8"
          >
            Chat Rooms
          </Link>
        </nav>

        <div className="p-4 border-t">
          <form action={logout}>
            <button
              type="submit"
              className="flex items-center gap-3 w-full px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-lg transition"
            >
              <Settings className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          </form>
          <Link
            href="/settings"
            className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-lg transition"
          >
            <Settings className="w-5 h-5" />{" "}
            <span className="font-medium">Settings</span>
          </Link>
        </div>
      </aside>

      {/* Main Dashboard */}
      <main className="flex-1 p-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">All Projects</h2>
            <Link
              href="/dashboard/new"
              className="bg-indigo-600 text-white px-4 py-2 rounded"
            >
              New Project
            </Link>
          </div>

          {/* Empty state OR grid */}
          {projects && projects.length === 0 ? (
            <div className="text-center text-gray-500 mt-20">
              <p className="text-lg font-medium">
                {filter ? `No ${filter} projects` : "No projects yet"}
              </p>

              <p className="text-sm mt-2">
                {filter
                  ? "Try another filter or create a new project"
                  : "Create your first project to get started"}
              </p>

              <Link
                href="/dashboard/new"
                className="inline-block mt-6 bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700"
              >
                New Project
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects?.map((project) => {
                const status =
                  project.status === "ongoing" ||
                  project.status === "completed" ||
                  project.status === "pending"
                    ? project.status
                    : "pending";

                const config =
                  statusConfig[status as keyof typeof statusConfig];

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
                      <Link
                        href={`/dashboard/projects/${project.id}`}
                        className="flex-1 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition text-center"
                      >
                        Open
                      </Link>

                      <button className="flex-1 border border-gray-300 py-2 rounded hover:bg-gray-50 transition">
                        Chat
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
