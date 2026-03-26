"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function createGig(formData: FormData) {
  const supabase = await createClient();

  // Get the currently logged in user
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/login");
  }

  // Extract data from the form
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const price = parseFloat(formData.get("price") as string);
  const category = formData.get("category") as string;
  const deliveryDays = parseInt(formData.get("deliveryDays") as string);
  const image = formData.get("image") as File | null;

  let imageUrl = null;

  // Handle image upload if provided
  if (image && image.size > 0) {
    const fileExt = image.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
    const filePath = `${user.id}/${fileName}`;

    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('gig-images')
      .upload(filePath, image);

    if (uploadError) {
      console.error("Image upload failed:", uploadError);
      return redirect("/dashboard?message=Failed to upload image");
    }

    // Get the public URL for the newly uploaded image
    const { data: { publicUrl } } = supabase.storage
      .from('gig-images')
      .getPublicUrl(filePath);

    imageUrl = publicUrl;
  }

  // Insert the service into the database
  const { error } = await supabase
    .from("services")
    .insert({
      seller_id: user.id,
      title,
      description,
      price,
      category,
      delivery_days: deliveryDays,
      image_url: imageUrl
    });

  if (error) {
    console.error("Error creating gig:", error);
    return redirect("/dashboard?message=Failed to create service: " + error.message);
  }

  // Also update the user's profile to mark them as a seller
  await supabase
    .from("profiles")
    .update({ is_seller: true })
    .eq("id", user.id);

  // Clear the Next.js cache so the new gig shows up everywhere!
  revalidatePath("/explore");
  revalidatePath("/dashboard");
  
  // Send them back to the dashboard with a success message
  redirect("/dashboard?message=Service successfully published!");
}