"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function updateProfile(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/login");
  }

  const firstName = formData.get("first_name") as string;
  const lastName = formData.get("last_name") as string;
  const bio = formData.get("bio") as string;
  const avatar = formData.get("avatar") as File | null;

  let avatarUrl = undefined; // Use undefined so if no new avatar is given, we don't overwrite with null

  // Handle image upload if provided
  if (avatar && avatar.size > 0) {
    const fileExt = avatar.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
    const filePath = `${user.id}/${fileName}`;

    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(filePath, avatar, { upsert: true });

    if (uploadError) {
      console.error("Avatar upload failed:", uploadError);
      return redirect("/dashboard/profile?message=Failed+to+upload+avatar");
    }

    const { data: { publicUrl } } = supabase.storage
      .from('avatars')
      .getPublicUrl(filePath);

    avatarUrl = publicUrl;
  }

  const updateData: any = {
    first_name: firstName,
    last_name: lastName,
    bio: bio || null,
  };

  if (avatarUrl !== undefined) {
    updateData.avatar_url = avatarUrl;
  }

  const { error } = await supabase
    .from("profiles")
    .update(updateData)
    .eq("id", user.id);

  if (error) {
    console.error("DB Error updating profile:", error);
    return redirect(`/dashboard/profile?message=Error:+${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/", "layout");
  redirect("/dashboard/profile?message=Profile+updated+successfully");
}