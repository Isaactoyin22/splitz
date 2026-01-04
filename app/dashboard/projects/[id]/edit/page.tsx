import { redirect, notFound } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import Link from "next/link";
import { updateProject } from "@/app/actions/projects";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditProjectPage(props: Props) {
  const params = await props.params;
  const supabase = createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // 🛡️ SECURITY: Fetch project ONLY if it belongs to the user
  const { data: project, error } = await supabase
    .from("projects")
    .select("*")
    .eq("id", params.id)
    .eq("user_id", user.id)
    .single();

  if (error || !project) {
    // If not found or not owned by user, show 404
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <div className="max-w-xl mx-auto bg-white shadow p-8 rounded-lg">
        <h2 className="text-2xl font-bold mb-6">Edit Project</h2>

        <form action={updateProject} className="space-y-6">
          <input type="hidden" name="id" value={project.id} />

          <div>
            <label className="block text-sm font-medium">Project Name</label>
            <input
              name="name"
              required
              defaultValue={project.name}
              className="w-full border p-2 rounded mt-1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Description</label>
            <textarea
              name="description"
              defaultValue={project.description || ""}
              className="w-full border p-2 rounded mt-1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Status</label>
            <select
              name="status"
              className="w-full border p-2 rounded mt-1"
              defaultValue={project.status}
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
              defaultValue={project.progress}
              className="w-full border p-2 rounded mt-1"
            />
          </div>

          <div className="flex items-center justify-between">
            <Link
              href={`/dashboard/projects/${project.id}`}
              className="px-4 py-2 border rounded hover:bg-gray-100"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}


