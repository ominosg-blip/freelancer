"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function updateGig(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const id = formData.get("id") as string;
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const price = formData.get("price") as string;
  const deliveryDays = formData.get("deliveryDays") as string;
  const category = formData.get("category") as string;
  const imageFile = formData.get("image") as File | null;

  // Validate ownership first
  const { data: service } = await supabase
    .from("services")
    .select("seller_id, image_url")
    .eq("id", id)
    .single();

  if (!service || service.seller_id !== user.id) {
    throw new Error("You do not have permission to edit this gig.");
  }

  let finalImageUrl = service.image_url;

  // Handle new image upload if provided
  if (imageFile && imageFile.size > 0) {
    const fileExt = imageFile.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
    const filePath = `${user.id}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('gig-images')
      .upload(filePath, imageFile);

    if (uploadError) {
      throw new Error("Failed to upload new image.");
    }

    const { data: { publicUrl } } = supabase.storage
      .from('gig-images')
      .getPublicUrl(filePath);

    finalImageUrl = publicUrl;
  }

  const { error } = await supabase
    .from("services")
    .update({
      title,
      description,
      price: parseInt(price),
      delivery_days: parseInt(deliveryDays),
      category,
      image_url: finalImageUrl
    })
    .eq("id", id);

  if (error) {
    throw new Error("Failed to update service: " + error.message);
  }

  revalidatePath("/dashboard");
  revalidatePath("/explore");
  revalidatePath(`/explore/${id}`);
  
  redirect("/dashboard?message=Service+successfully+updated");
}