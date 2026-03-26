"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function placeOrder(formData: FormData) {
  const serviceId = formData.get("serviceId") as string;
  if (!serviceId) throw new Error("Service ID is required.");

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/login");
  }

  // 1. Fetch the service to ensure it exists, get the price, and get the seller
  const { data: service, error: serviceError } = await supabase
    .from("services")
    .select("id, seller_id, price")
    .eq("id", serviceId)
    .single();

  if (serviceError || !service) {
    return redirect(`/explore?message=Service+not+found`);
  }

  // 2. Business Logic: Prevent buying your own gig
  if (user.id === service.seller_id) {
    return redirect(`/explore/${serviceId}?message=Cannot+buy+your+own+service`);
  }

  // 3. Create the Order securely
  const { error: orderError } = await supabase
    .from("orders")
    .insert({
      service_id: service.id,
      buyer_id: user.id,
      seller_id: service.seller_id,
      price: service.price,
      status: "pending"
    });

  if (orderError) {
    console.error("Order creation failed:", orderError);
    return redirect(`/explore/${serviceId}?message=Failed+to+place+order`);
  }

  // 4. Invalidate cache and redirect to dashboard orders page
  revalidatePath("/dashboard/orders");
  redirect("/dashboard/orders?message=Order+placed+successfully");
}