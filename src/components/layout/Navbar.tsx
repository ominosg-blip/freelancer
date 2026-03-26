import Link from "next/link";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";
import { signOutAction } from "@/app/auth/signout/actions";

export async function Navbar() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <nav className="border-b border-stone-200 bg-white/95 backdrop-blur-xl sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-display font-bold text-xl tracking-tight text-stone-900">
          SkillForge.
        </Link>
        <div className="hidden md:flex space-x-8 items-center cursor-pointer">
          <Link href="/explore" className="text-sm font-medium text-stone-500 hover:text-stone-900 transition">
            Explore Services
          </Link>
          <Link href="/how-it-works" className="text-sm font-medium text-stone-500 hover:text-stone-900 transition">
            How it Works
          </Link>
        </div>
        <div className="flex items-center space-x-4">
          {user ? (
            <>
               <Link href="/dashboard" className="text-sm font-medium text-stone-900 hover:text-stone-600 transition">
                Dashboard
              </Link>
              <form action={signOutAction}>
                <Button type="submit" variant="outline" className="rounded-full text-stone-900 shadow-sm border-stone-200 h-9 bg-transparent hover:bg-stone-100">
                  Sign out
                </Button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-medium text-stone-900 hover:text-stone-600 transition">
                Log in
              </Link>
              <Link href="/signup">
                <Button className="rounded-full bg-teal-600 hover:bg-teal-700 text-white shadow-sm h-9">
                  Join Now
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}