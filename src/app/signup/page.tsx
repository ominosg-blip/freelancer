import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signup } from "@/app/auth/actions";

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ message?: string }> }) {
  const params = await searchParams;
  const message = params.message;
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50 font-sans p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border border-stone-200">
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl font-bold text-stone-900 mb-2">Create an account</h1>
          <p className="text-stone-500">Join SkillForge with your student email</p>
        </div>

        {message && (
          <div className="mb-6 p-4 bg-stone-100 border border-stone-200 text-stone-800 text-sm rounded-lg">
            {message}
          </div>
        )}

        <form action={signup} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName" className="text-stone-700">First Name</Label>
              <Input id="firstName" name="firstName" placeholder="Jane" className="h-11 bg-stone-50 border-stone-200" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName" className="text-stone-700">Last Name</Label>
              <Input id="lastName" name="lastName" placeholder="Doe" className="h-11 bg-stone-50 border-stone-200" required />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-stone-700">University Email address</Label>
            <Input id="email" name="email" type="email" placeholder="jane.doe@university.edu" className="h-11 bg-stone-50 border-stone-200 focus-visible:ring-teal-500" required />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password" className="text-stone-700">Password</Label>
            <Input id="password" name="password" type="password" className="h-11 bg-stone-50 border-stone-200 focus-visible:ring-teal-500" required minLength={6} />
          </div>

          <Button type="submit" className="w-full h-11 bg-teal-600 hover:bg-teal-700 text-white font-medium text-base rounded-lg">
            Create Account
          </Button>
        </form>

        <div className="mt-8 text-center text-sm text-stone-600 border-t border-stone-100 pt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-teal-600 hover:text-teal-700 font-medium">
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
}