import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Code, PenTool, BookOpen, MonitorPlay, GraduationCap, ArrowRight, ShieldCheck, Zap, LineChart, SlidersHorizontal } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative flex flex-col items-center justify-center text-center px-6 py-24 md:py-32 bg-stone-50 overflow-hidden">
          {/* Decorative background elements */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-teal-50/50 rounded-full blur-3xl -z-10" />
          
          <span className="text-teal-700 font-semibold tracking-wider text-xs uppercase mb-6 bg-teal-50 px-4 py-1.5 rounded-full border border-teal-100">
            Campus Freelance Platform
          </span>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold max-w-4xl text-stone-900 tracking-tight leading-tight mb-6">
            Buy and sell services from <span className="text-stone-400">verified students.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-stone-500 max-w-2xl mb-12 font-sans">
            The trustworthy, minimal, and secure way to hire talent on campus. From essay proofreading to full-stack web development.
          </p>

          {/* Global Search Bar */}
          <form action="/explore" method="GET" className="flex flex-col sm:flex-row gap-3 w-full max-w-3xl mb-12 relative z-10">
            <div className="relative flex-1 group">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                <svg className="h-6 w-6 text-stone-400 group-focus-within:text-teal-500 transition-colors" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                name="q"
                placeholder="Search for 'Video Editing', 'Python Tutor'..."
                className="w-full pl-14 pr-16 py-4 md:py-5 rounded-full border-2 border-stone-200 focus:outline-none focus:border-teal-500 text-lg bg-white transition-all text-stone-800 shadow-sm hover:shadow-md"
              />
              <div className="absolute inset-y-0 right-2 flex items-center">
                <Link href="/explore" title="Advanced Filters">
                  <Button type="button" variant="ghost" size="icon" className="rounded-full text-stone-400 hover:text-teal-600 hover:bg-teal-50 h-10 w-10 md:h-12 md:w-12">
                    <SlidersHorizontal className="h-5 w-5 md:h-6 md:w-6" />
                  </Button>
                </Link>
              </div>
            </div>
            <Button type="submit" size="lg" className="rounded-full bg-teal-600 hover:bg-teal-700 text-white px-10 h-14 md:h-auto text-lg w-full sm:w-auto font-medium shadow-md transition-transform active:scale-95">
              Search
            </Button>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-4 z-10">
            <Link href="/explore">
              <Button size="lg" className="rounded-full bg-stone-900 hover:bg-stone-800 text-white px-8 h-12 text-base shadow-sm">
                Explore Gigs
              </Button>
            </Link>
            <Link href="/dashboard/create-gig">
              <Button size="lg" variant="outline" className="rounded-full border-stone-200 text-stone-900 px-8 h-12 text-base hover:bg-stone-100 bg-white">
                Become a Seller
              </Button>
            </Link>
          </div>
        </section>

        {/* LOGO CLOUD / TRUSTED BY */}
        <section className="border-y border-stone-100 bg-white py-10 px-6">
          <div className="max-w-7xl mx-auto text-center flex flex-col items-center">
            <p className="text-sm font-semibold tracking-widest text-stone-400 uppercase mb-8">Trusted by students doing the hardest work</p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale saturate-0 hover:grayscale-0 transition-all duration-500">
               <span className="font-display font-bold text-2xl">Stanford</span>
               <span className="font-display font-bold text-2xl">MIT</span>
               <span className="font-display font-bold text-2xl">Berkeley</span>
               <span className="font-display font-bold text-2xl">Harvard</span>
               <span className="font-display font-bold text-2xl">Oxford</span>
            </div>
          </div>
        </section>

        {/* FEATURED CATEGORIES */}
        <section className="py-24 px-6 max-w-7xl mx-auto w-full bg-white">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-stone-900 mb-4 tracking-tight">Need it done? <br/>Find a student for it.</h2>
              <p className="text-stone-500 text-lg md:text-xl">Discover specific talent tailored to what you need.</p>
            </div>
            <Link href="/explore" className="group flex items-center gap-2 text-teal-600 font-semibold hover:text-teal-700 transition-colors">
              Browse all categories <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Programming & Tech", icon: Code, desc: "Web, Mobile, Scripts" },
              { name: "Graphics & Design", icon: PenTool, desc: "Logos, UI/UX, Flyers" },
              { name: "Writing & Translation", icon: BookOpen, desc: "Essays, Proofreading, Blogs" },
              { name: "Video & Animation", icon: MonitorPlay, desc: "Editing, Reels, Motion" }
            ].map((cat, i) => (
              <Link href={`/explore?category=${encodeURIComponent(cat.name)}`} key={i} className="group block h-full">
                <div className="bg-stone-50 border border-stone-100 rounded-2xl p-8 hover:bg-white hover:border-teal-100 hover:shadow-xl hover:shadow-teal-500/5 transition-all duration-300 h-full flex flex-col items-start translate-y-0 hover:-translate-y-1">
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-stone-100 text-stone-900 group-hover:text-teal-600 group-hover:bg-teal-50 mb-6 transition-colors">
                    <cat.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-stone-900 mb-2">{cat.name}</h3>
                  <p className="text-stone-500 font-medium">{cat.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* FEATURES / VALUE PRROPOSITION */}
        <section className="bg-stone-900 text-stone-50 py-24 px-6 overflow-hidden relative">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 leading-tight">A whole ecosystem designed for <span className="text-teal-400">student freelancers.</span></h2>
              <p className="text-stone-400 text-lg mb-10 max-w-lg">
                SkillForge is strictly built to empower peers to work with peers without insane fee structures or obscure bidding wars. 
              </p>
              
              <div className="space-y-8">
                {[
                  { title: "Verified Student Network", desc: "No massive agencies. You're working directly with real students building their portfolios.", icon: GraduationCap },
                  { title: "Secure Payments", desc: "Funds are held safely and only released when you are 100% satisfied with the submitted work.", icon: ShieldCheck },
                  { title: "Zero Hassle Dashboards", desc: "Manage your inbox, orders, reviews, and analytics right from a clean, simple dashboard.", icon: LineChart }
                ].map((feat, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="bg-white/10 p-3 rounded-lg text-teal-400 shrink-0">
                      <feat.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-1 text-white">{feat.title}</h4>
                      <p className="text-stone-400">{feat.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Visual Abstract */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/20 to-purple-500/20 rounded-3xl blur-2xl" />
              <div className="bg-stone-800 border border-stone-700/50 rounded-3xl p-8 relative shadow-2xl overflow-hidden">
                <div className="border-b border-stone-700 pb-4 mb-6 flex justify-between items-center">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                    <div className="w-3 h-3 rounded-full bg-green-400/80" />
                  </div>
                  <span className="text-stone-500 text-xs font-mono">dashboard/earnings</span>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-stone-900 rounded-xl p-5 flex justify-between items-center border border-stone-700/50">
                    <div>
                      <p className="text-stone-400 text-sm mb-1">Net Income</p>
                      <p className="text-2xl font-display font-bold text-white">$450.00</p>
                    </div>
                    <Zap className="text-yellow-400 w-8 h-8 opacity-80" />
                  </div>
                  <div className="bg-stone-900 rounded-xl p-5 border border-stone-700/50">
                    <p className="text-stone-400 text-sm mb-4">Recent Transactions</p>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-stone-300">Logo Design</span>
                        <span className="text-teal-400 font-medium">+$50.00</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-stone-300">Python Scripting</span>
                        <span className="text-teal-400 font-medium">+$120.00</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Banne */}
        <section className="py-24 px-6 bg-teal-600 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Ready to get started?</h2>
            <p className="text-teal-100 text-xl mb-10">Join thousands of students buying and selling services every day.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup">
                <Button size="lg" className="rounded-full bg-stone-900 hover:bg-stone-800 text-white px-8 h-14 text-lg w-full sm:w-auto">
                  Create an Account
                </Button>
              </Link>
              <Link href="/explore">
                <Button size="lg" variant="outline" className="rounded-full bg-transparent border-teal-400 text-white hover:bg-teal-500 hover:text-white px-8 h-14 text-lg w-full sm:w-auto">
                  Browse Services
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
