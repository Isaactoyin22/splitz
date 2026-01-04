import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export default function NewProject() {
  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <div className="max-w-xl mx-auto bg-white shadow p-8 rounded-lg">
        <h2 className="text-2xl font-bold mb-6">Create New Project</h2>

        <form action={createProject} className="space-y-6">
          <div>
            <label className="block text-sm font-medium">Project Name</label>
            <input
              name="name"
              required
              className="w-full border p-2 rounded mt-1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Description</label>
            <textarea
              name="description"
              className="w-full border p-2 rounded mt-1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Status</label>
            <select
              name="status"
              className="w-full border p-2 rounded mt-1"
              defaultValue="pending"
            >
              <option value="pending">Pending</option>
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Progress (%)</label>
            <input
              type="number"
              name="progress"
              min="0"
              max="100"
              defaultValue={0}
              className="w-full border p-2 rounded mt-1"
            />
          </div>

          <div className="flex items-center justify-between">
            <Link
              href="/dashboard"
              className="px-4 py-2 border rounded hover:bg-gray-100"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export async function createProject(formData: FormData) {
  "use server";

  const supabase = createSupabaseServerClient();

  // 🔐 AUTH CHECK
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Not authenticated");
  }

  // 📦 FORM DATA
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const status = formData.get("status") as string;
  const progress = Number(formData.get("progress"));

  // 💾 INSERT PROJECT (USER-SCOPED)
  const { error } = await supabase.from("projects").insert([
    {
      name,
      description,
      status,
      progress,
      user_id: user.id,
    },
  ]);

  if (error) {
    console.error("Insert failed:", error);
    throw new Error("Failed to create project");
  }

  redirect("/dashboard");
}
