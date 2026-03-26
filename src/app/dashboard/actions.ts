"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function deleteService(serviceId: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error("Unauthorized");

  // Fetch image url to delete from storage if we wanted (optional optimization)
  const { data: service } = await supabase
    .from("services")
    .select("seller_id, image_url")
    .eq("id", serviceId)
    .single();

  if (!service || service.seller_id !== user.id) {
    throw new Error("You can only delete your own services.");
  }

  // If there's an image, delete it from storage
  if (service.image_url) {
    const urlParts = service.image_url.split('/gig-images/');
    if (urlParts.length === 2) {
      const storagePath = urlParts[1];
      await supabase.storage.from('gig-images').remove([storagePath]);
    }
  }

  // Delete related reviews first to avoid foreign key constraints
  const { error: reviewsErr } = await supabase.from("reviews").delete().eq("service_id", serviceId);
  if (reviewsErr) throw new Error(`Reviews cleanup failed: ${reviewsErr.message}`);

  // Fetch orders related to this service to delete them
  // Messages are independent of orders in this schema design, they rely on conversations
  const { error: ordersErr } = await supabase.from("orders").delete().eq("service_id", serviceId);
  if (ordersErr) throw new Error(`Orders cleanup failed: ${ordersErr.message}`);

  // Delete the database record
  const { data: deletedService, error } = await supabase
    .from("services")
    .delete()
    .eq("id", serviceId)
    .select();

  console.log("DELETION RESULT:", { deletedService, error });

  if (error) {
    console.error("Delete service error:", error);
    throw new Error(`Failed to delete service: ${error.message}`);
  }

  if (!deletedService || deletedService.length === 0) {
    throw new Error("Gig was not deleted. This is likely due to an active database connection or RLS policy preventing deletion.");
  }

  revalidatePath("/dashboard");
  revalidatePath("/explore");
}