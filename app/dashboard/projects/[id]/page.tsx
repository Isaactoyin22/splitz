import { redirect, notFound } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import Link from "next/link";
import { deleteProject } from "@/app/actions/projects";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProjectPage(props: Props) {
  const params = await props.params;
  const supabase = createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: project, error } = await supabase
    .from("projects")
    .select("*")
    .eq("id", params.id)
    .eq("user_id", user.id)
    .single();

  if (error || !project) {
    notFound();
  }

  return (
    <div className="min-h-screen p-10 bg-gray-50">
      <Link
        href="/dashboard"
        className="text-sm text-indigo-600 hover:underline mb-6 inline-block"
      >
        ← Back to dashboard
      </Link>

      <div className="max-w-3xl mx-auto bg-white shadow rounded-lg p-8">
        <h1 className="text-3xl  text-indigo-600 font-bold mb-4">
          {project.name}
        </h1>

        <p className="text-gray-600 mb-6">
          {project.description || "No description provided"}
        </p>

        <div className="space-y-4">
          <div>
            <span className="font-medium text-gray-600">Status:</span>{" "}
            <span className="capitalize text-gray-600">{project.status}</span>
          </div>

          <div>
            <span className="font-medium text-gray-600">Progress:</span>{" "}
            {project.progress}%
          </div>
        </div>
        <div className="mt-8 flex gap-4">
          <a
            href={`/dashboard/projects/${project.id}/edit`}
            className="px-4 py-2 border rounded  text-gray-600 hover:bg-gray-50"
          >
            Edit
          </a>

          <form action={deleteProject}>
            <input type="hidden" name="id" value={project.id} />
            <button
              type="submit"
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Delete
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
