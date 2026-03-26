"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  
  // Wipe the entire router cache so Next.js forgets the old user
  revalidatePath("/", "layout");
  redirect("/");
}