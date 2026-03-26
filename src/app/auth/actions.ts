"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function login(formData: FormData) {
  const supabase = await createClient();

  const data = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  const { error } = await supabase.auth.signInWithPassword(data);

  if (error) {
    return redirect("/login?message=" + error.message);
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function signup(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const firstName = formData.get("firstName") as string;
  const lastName = formData.get("lastName") as string;

  // Real world validation: ensure it's a student email (simplified for now)
  // We allow .edu, .org, and .ac.in for international student emails
  if (!email.endsWith(".edu") && !email.endsWith(".org") && !email.endsWith(".ac.in")) {
    return redirect("/signup?message=You must use a valid university email (.edu, .org, .ac.in) to join.");
  }

  const { error, data: authData } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        first_name: firstName,
        last_name: lastName,
        is_seller: false, // by default they are a buyer
      },
    },
  });

  if (error) {
    return redirect("/signup?message=" + error.message);
  }

  revalidatePath("/", "layout");
  
  // Since we turned off email confirmation in Supabase (or need them to just login for testing)
  redirect("/login?message=Account created successfully! You can now log in.");
}