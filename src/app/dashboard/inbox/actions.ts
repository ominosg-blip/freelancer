"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function startConversation(targetUserId: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error("Must be logged in to send a message.");

  if (user.id === targetUserId) {
    throw new Error("You cannot message yourself.");
  }

  // Ensure consistent ordering so we don't create duplicates
  const participant1 = user.id < targetUserId ? user.id : targetUserId;
  const participant2 = user.id < targetUserId ? targetUserId : user.id;

  // Check if conversation already exists
  const { data: existingConvo } = await supabase
    .from("conversations")
    .select("id")
    .eq("participant1_id", participant1)
    .eq("participant2_id", participant2)
    .single();

  if (existingConvo) {
    return redirect(`/dashboard/inbox/${existingConvo.id}`);
  }

  // Create new conversation
  const { data: newConvo, error } = await supabase
    .from("conversations")
    .insert({
      participant1_id: participant1,
      participant2_id: participant2
    })
    .select("id")
    .single();

  if (error || !newConvo) {
    throw new Error("Failed to start conversation");
  }

  return redirect(`/dashboard/inbox/${newConvo.id}`);
}

export async function sendMessage(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error("Unauthorized");

  const conversationId = formData.get("conversationId") as string;
  const content = formData.get("content") as string;
  const messageId = formData.get("messageId") as string;

  if (!content.trim()) return;

  const insertPayload: any = {
    conversation_id: conversationId,
    sender_id: user.id,
    content: content.trim()
  };

  if (messageId) {
    insertPayload.id = messageId;
  }

  const { error } = await supabase
    .from("messages")
    .insert(insertPayload);

  if (error) {
    throw new Error("Failed to send message: " + error.message);
  }

  // Update conversation's updated_at timestamp to float to top
  await supabase
    .from("conversations")
    .update({ updated_at: new Date().toISOString() })
    .eq("id", conversationId);

  revalidatePath(`/dashboard/inbox/${conversationId}`);
  revalidatePath(`/dashboard/inbox`);
}
