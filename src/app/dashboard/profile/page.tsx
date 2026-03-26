import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import ProfileForm from "./ProfileForm";

export default async function ProfileSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const resolvedSearch = await searchParams;
  const message = resolvedSearch?.message as string;

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <h1 className="text-3xl font-display font-bold text-stone-900">Profile Settings</h1>
        <Link href={`/profile/${user.id}`} className="w-full md:w-auto">
          <Button variant="outline" className="w-full md:w-auto rounded-xl border-stone-200 text-stone-700 bg-white">
            View Public Profile
          </Button>
        </Link>
      </div>

      {message && (
        <div className="mb-6 p-4 bg-teal-50 border border-teal-200 text-teal-700 rounded-xl text-sm font-medium">
          {message}
        </div>
      )}

      <ProfileForm profile={profile} />
    </div>
  );
}