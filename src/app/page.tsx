import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-24 bg-stone-50">
        <span className="text-teal-700 font-semibold tracking-wider text-xs uppercase mb-6 bg-teal-50 px-4 py-1.5 rounded-full border border-teal-100">
          Campus Freelance Platform
        </span>
        <h1 className="text-5xl md:text-7xl font-display font-bold max-w-4xl text-stone-900 tracking-tight leading-tight mb-6">
          Buy and sell services from <span className="text-stone-400">verified students.</span>
        </h1>
        <p className="text-lg text-stone-500 max-w-2xl mb-10 font-sans">
          The trustworthy, minimal, and secure way to hire talent on campus. From essay proofreading to full-stack web development.
        </p>

        {/* Global Search Bar */}
        <form action="/explore" method="GET" className="flex flex-col sm:flex-row gap-3 w-full max-w-3xl mb-12 relative animate-fade-in-up">
           <div className="relative flex-1">
             <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="h-6 w-6 text-stone-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
             </div>
             <input
              type="text"
              name="q"
              placeholder="Search for 'Video Editing', 'Python Tutor', 'Resume Review'..."
              className="w-full pl-12 pr-4 py-4 rounded-full border border-stone-200 shadow-sm focus:outline-none focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 text-lg bg-white transition-all text-stone-800"
             />
           </div>
           <Button type="submit" size="lg" className="rounded-full bg-teal-600 hover:bg-teal-700 text-white px-8 h-16 sm:h-auto text-lg w-full sm:w-auto font-medium shadow-md transition-transform active:scale-95">
             Search
           </Button>
        </form>

        <div className="flex gap-4">
          <Link href="/explore">
            <Button size="lg" className="rounded-full bg-stone-900 hover:bg-stone-800 text-white px-8 h-12 text-base">
              Explore Gigs
            </Button>
          </Link>
          <Link href="/dashboard/create-gig">
            <Button size="lg" variant="outline" className="rounded-full border-stone-200 text-stone-900 px-8 h-12 text-base hover:bg-white bg-transparent">
              Become a Seller
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
