"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateOrderStatus(orderId: string, newStatus: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Must be logged in");
  }

  // 1. Verify the user is authorized to perform this update
  const { data: order } = await supabase
    .from("orders")
    .select("seller_id, buyer_id, status")
    .eq("id", orderId)
    .single();

  if (!order) {
    throw new Error("Order not found.");
  }

  const isSeller = order.seller_id === user.id;
  const isBuyer = order.buyer_id === user.id;

  if (!isSeller && !isBuyer) {
    throw new Error("You are not authorized to update this order.");
  }

  // Enforce workflow rules:
  // Seller can do: pending -> in_progress, in_progress -> delivered
  // Buyer can do: delivered -> completed
  if (isSeller && (newStatus === "completed" || newStatus === "pending")) {
    throw new Error("Sellers cannot complete or reset an order.");
  }
  
  if (isBuyer && newStatus !== "completed") {
    throw new Error("Buyers can only accept deliveries and complete the order.");
  }

  // 2. Perform the update
  const { error } = await supabase
    .from("orders")
    .update({ status: newStatus })
    .eq("id", orderId);

  if (error) {
    throw new Error("Failed to update status");
  }

  // 3. Clear the cache so the dashboard immediately updates
  revalidatePath("/dashboard/orders");
  revalidatePath("/dashboard");
}

export async function createReview(
  orderId: string,
  serviceId: string,
  sellerId: string,
  rating: number,
  comment: string
) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Must be logged in to leave a review");
  }

  // Make sure this order belongs to the buyer and exists
  const { data: order } = await supabase
    .from("orders")
    .select("buyer_id, status")
    .eq("id", orderId)
    .single();

  if (!order || order.buyer_id !== user.id || order.status !== "completed") {
    throw new Error("You can only review completed orders you purchased.");
  }

  const { error } = await supabase
    .from("reviews")
    .insert({
      order_id: orderId,
      service_id: serviceId,
      buyer_id: user.id,
      seller_id: sellerId,
      rating,
      comment
    });

  if (error) {
    if (error.code === "23505") { // Unique violation
      throw new Error("You already reviewed this order.");
    }
    throw new Error("Failed to submit review");
  }

  // Invalidate explore page to show new review
  revalidatePath(`/explore/${serviceId}`);
  revalidatePath("/dashboard/orders");
}