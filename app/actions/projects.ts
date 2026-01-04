"use server";

import { createSupabaseServerClient } from "@/lib/supabase-server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function updateProject(formData: FormData) {
  const supabase = createSupabaseServerClient();
  const id = formData.get("id") as string;
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const status = formData.get("status") as string;
  const progress = Number(formData.get("progress"));

  // 🔐 AUTH CHECK
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Not authenticated");
  }

  // 🔐 SECURITY: Update ONLY if project belongs to user
  const { error } = await supabase
    .from("projects")
    .update({
      name,
      description,
      status,
      progress,
    })
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    console.error("Update failed:", error);
    throw new Error("Failed to update project: " + error.message);
  }

  console.log("Update success, revalidating...");
  revalidatePath("/dashboard");
  revalidatePath(`/dashboard/projects/${id}`);
  redirect(`/dashboard/projects/${id}`);
}

export async function deleteProject(formData: FormData) {
  const supabase = createSupabaseServerClient();
  const id = formData.get("id") as string;

  // 🔐 AUTH CHECK
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // 🔐 SECURITY: Delete ONLY if project belongs to user
  const { error } = await supabase
    .from("projects")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    console.error("Delete failed:", error);
    throw new Error("Failed to delete project: " + error.message);
  }

  console.log("Delete success, revalidating...");
  revalidatePath("/dashboard");
  redirect("/dashboard");
}
