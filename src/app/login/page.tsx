import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { login } from "@/app/auth/actions";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ message?: string }> }) {
  const params = await searchParams;
  const message = params.message;
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50 font-sans p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border border-stone-200">
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl font-bold text-stone-900 mb-2">Welcome back</h1>
          <p className="text-stone-500">Log in to your SkillForge account</p>
        </div>

        {message && (
          <div className="mb-6 p-4 bg-stone-100 border border-stone-200 text-stone-800 text-sm rounded-lg">
            {message}
          </div>
        )}

        <form action={login} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-stone-700">Email address</Label>
            <Input id="email" name="email" type="email" placeholder="you@university.edu" className="h-11 bg-stone-50 border-stone-200 focus-visible:ring-teal-500" required />
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <Label htmlFor="password" className="text-stone-700">Password</Label>
              <Link href="#" className="text-sm text-teal-600 hover:text-teal-700 font-medium">Forgot?</Link>
            </div>
            <Input id="password" name="password" type="password" className="h-11 bg-stone-50 border-stone-200 focus-visible:ring-teal-500" required />
          </div>

          <Button type="submit" className="w-full h-11 bg-stone-900 hover:bg-stone-800 text-white font-medium text-base rounded-lg">
            Sign In
          </Button>
        </form>

        <div className="mt-8 text-center text-sm text-stone-600 border-t border-stone-100 pt-6">
          Don't have an account?{" "}
          <Link href="/signup" className="text-teal-600 hover:text-teal-700 font-medium">
            Sign up now
          </Link>
        </div>
      </div>
    </div>
  );
}