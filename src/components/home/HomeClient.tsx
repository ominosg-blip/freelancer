"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Code, PenTool, BookOpen, MonitorPlay, GraduationCap, ArrowRight, ShieldCheck, Zap, LineChart, SlidersHorizontal, Sparkles, BrainCircuit } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export function HomeClient() {
  const router = useRouter();

  return (
    <main className="flex-1 relative bg-stone-50 overflow-hidden">
      {/* Light subtle grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e7e5e4_1px,transparent_1px),linear-gradient(to_bottom,#e7e5e4_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />
      
      {/* HERO SECTION */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-32 md:py-48 z-10 min-h-[90vh]">
        {/* Soft Background Orbs */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.5, scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-teal-100/50 rounded-full blur-[100px] -z-10" 
        />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 text-teal-700 font-semibold tracking-wider text-xs uppercase mb-8 bg-teal-50 px-4 py-2 rounded-full border border-teal-200 shadow-sm">
            <Sparkles className="w-4 h-4" /> Next-Gen AI Campus Freelance Platform
          </span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-bold max-w-5xl tracking-tight leading-[1.1] mb-8 text-stone-900"
        >
          Connect with verified students using <span className="text-teal-600">intelligent algorithms.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
          className="text-xl md:text-2xl text-stone-500 max-w-3xl mb-14 font-sans font-normal"
        >
          The trustworthy, hyper-fast, and secure way to hire talent on campus. From neural network tutoring to flawless full-stack web development.
        </motion.p>

        {/* AI Search Bar */}
        <motion.form 
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          action="/explore" method="GET" className="flex flex-col sm:flex-row gap-4 w-full max-w-3xl mb-16 relative z-10"
        >
          <div className="relative flex-1 group">
            <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
              <BrainCircuit className="h-6 w-6 text-stone-400 group-focus-within:text-teal-600 transition-colors" />
            </div>
            <input
              type="text"
              name="q"
              placeholder="Ask the AI to find 'Expert Video Editor'..."
              className="w-full pl-16 pr-16 py-5 md:py-6 rounded-2xl border border-stone-200 bg-white focus:outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-50 text-xl transition-all text-stone-900 placeholder:text-stone-400 shadow-sm group-hover:shadow-md"
            />
            <div className="absolute inset-y-0 right-3 flex items-center">
              <Button type="button" variant="ghost" size="icon" className="rounded-xl text-stone-500 hover:text-teal-600 hover:bg-teal-50 h-12 w-12 transition-colors" onClick={() => router.push("/explore")}>
                <SlidersHorizontal className="h-6 w-6" />
              </Button>
            </div>
          </div>
          <Button type="submit" size="lg" className="rounded-2xl bg-teal-600 hover:bg-teal-700 text-white px-10 h-16 md:h-auto text-xl w-full sm:w-auto font-medium shadow-md transition-all active:scale-95 border border-transparent cursor-pointer">
            Generate Match
          </Button>
        </motion.form>
      </section>

      {/* LOGO CLOUD */}
      <section className="border-y border-stone-200 bg-white py-12 px-6 relative z-10">
        <div className="max-w-7xl mx-auto text-center flex flex-col items-center">
          <p className="text-sm font-semibold tracking-widest text-stone-400 uppercase mb-8">Trusted by students at elite institutions</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 hover:opacity-100 transition-opacity duration-700 cursor-default">
             <span className="font-display font-bold text-2xl text-stone-800">Stanford</span>
             <span className="font-display font-bold text-2xl text-stone-800">MIT</span>
             <span className="font-display font-bold text-2xl text-stone-800">Berkeley</span>
             <span className="font-display font-bold text-2xl text-stone-800">Harvard</span>
             <span className="font-display font-bold text-2xl text-stone-800">Oxford</span>
          </div>
        </div>
      </section>

      {/* FEATURED CATEGORIES - Nordic Minimal */}
      <section className="py-32 px-6 max-w-7xl mx-auto w-full relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6"
        >
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-stone-900 mb-6 tracking-tight">Need it done fast? <br/><span className="text-stone-400">Let algorithms find them.</span></h2>
            <p className="text-stone-500 text-xl">Discover hyper-specific talent tailored to exactly what you need.</p>
          </div>
          <Link href="/explore" className="group flex items-center gap-3 text-teal-700 text-lg font-medium hover:text-teal-800 transition-all bg-white hover:bg-stone-50 px-6 py-3 rounded-full border border-stone-200 shadow-sm cursor-pointer">
            Explore Network <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: "Programming & Tech", icon: Code, desc: "Web, Mobile, Scripts" },
            { name: "Graphics & Design", icon: PenTool, desc: "Logos, UI/UX, Flyers" },
            { name: "Writing & Translation", icon: BookOpen, desc: "Essays, Proofreading, Blogs" },
            { name: "Video & Animation", icon: MonitorPlay, desc: "Editing, Reels, Motion" }
          ].map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="h-full"
            >
              <Link href={`/explore?category=${encodeURIComponent(cat.name)}`} className="group block h-full">
                <div className="bg-white border border-stone-200 rounded-3xl p-8 hover:shadow-lg hover:border-stone-300 transition-all duration-300 h-full flex flex-col items-start cursor-pointer relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-teal-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="bg-stone-50 p-4 rounded-2xl border border-stone-100 text-stone-600 group-hover:text-teal-600 group-hover:bg-teal-50 mb-8 transition-colors relative z-10">
                    <cat.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-stone-900 mb-3 relative z-10">{cat.name}</h3>
                  <p className="text-stone-500 font-normal relative z-10 text-lg">{cat.desc}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURES / VALUE PRROPOSITION */}
      <section className="bg-white text-stone-800 py-32 px-6 overflow-hidden relative z-10 border-t border-stone-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-8 leading-tight text-stone-900">An ecosystem engineered for <span className="text-teal-600">future talent.</span></h2>
            <p className="text-stone-500 text-xl mb-12 max-w-lg font-normal leading-relaxed">
              SkillForge integrates AI matching to streamline freelance work among peers, eliminating insane fee structures and obscure bidding wars entirely. 
            </p>
            
            <div className="space-y-10">
              {[
                { title: "Verified Intelligent Network", desc: "No massive agencies. AI verification ensures you're working directly with real top-tier students.", icon: GraduationCap },
                { title: "Quantum Secure Payments", desc: "Funds are encrypted and held safely, only released when our system verifies complete satisfaction.", icon: ShieldCheck },
                { title: "Predictive Dashboards", desc: "Manage inbox, orders, and analytics with machine-learning insights right from a seamless dashboard.", icon: LineChart }
              ].map((feat, i) => (
                <div key={i} className="flex gap-6 items-start group hover:-translate-y-1 transition-transform cursor-pointer" title="Feature insight">
                  <div className="bg-stone-50 border border-stone-200 p-4 rounded-2xl text-stone-500 group-hover:text-teal-600 group-hover:bg-teal-50 group-hover:border-teal-200 transition-all shrink-0">
                    <feat.icon className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold mb-2 text-stone-900 group-hover:text-teal-700 transition-colors">{feat.title}</h4>
                    <p className="text-stone-500 font-normal leading-relaxed text-lg">{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          {/* Visual Abstract */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, type: "spring" }}
            className="relative perspective-1000"
          >
            <div className="absolute inset-0 bg-teal-100/50 rounded-[2.5rem] blur-3xl" />
            <div className="bg-white border border-stone-200 rounded-[2.5rem] p-8 md:p-10 relative shadow-xl overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5"><BrainCircuit className="w-32 h-32 text-stone-900" /></div>
              
              <div className="border-b border-stone-100 pb-6 mb-8 flex justify-between items-center relative z-10">
                <div className="flex gap-3">
                  <div className="w-3.5 h-3.5 rounded-full bg-stone-300" />
                  <div className="w-3.5 h-3.5 rounded-full bg-stone-300" />
                  <div className="w-3.5 h-3.5 rounded-full bg-stone-300" />
                </div>
                <span className="text-stone-500 text-sm font-mono tracking-widest bg-stone-50 px-3 py-1 rounded-full border border-stone-200">node_id: dashboard</span>
              </div>
              
              <div className="space-y-6 relative z-10">
                <div className="bg-stone-50 rounded-2xl p-6 flex justify-between items-center border border-stone-200 hover:border-teal-300 transition-all cursor-default group hover:bg-white hover:shadow-md">
                  <div>
                    <p className="text-stone-500 text-sm mb-2 font-medium tracking-wide">Net Income (AI Projected)</p>
                    <p className="text-4xl font-display font-bold text-stone-900 tracking-tight flex items-center gap-3">
                      $450.00 
                      <span className="text-teal-600 text-lg opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 flex items-center">▲ 12%</span>
                    </p>
                  </div>
                  <div className="bg-teal-50 p-4 rounded-xl border border-teal-100 group-hover:scale-110 transition-transform">
                    <Zap className="text-teal-600 w-8 h-8" />
                  </div>
                </div>
                <div className="bg-stone-50 rounded-2xl p-6 border border-stone-200">
                  <p className="text-stone-500 text-sm mb-5 font-medium tracking-wide">Algorithmic Transactions</p>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-base border-b border-stone-200 pb-4 group cursor-default">
                      <span className="text-stone-700 flex items-center gap-3"><Code className="w-5 h-5 text-stone-400"/> Logo Design</span>
                      <span className="text-stone-900 font-semibold">+$50.00</span>
                    </div>
                    <div className="flex justify-between items-center text-base pt-1 group cursor-default">
                      <span className="text-stone-700 flex items-center gap-3"><MonitorPlay className="w-5 h-5 text-stone-400" /> Python Scripting</span>
                      <span className="text-stone-900 font-semibold">+$120.00</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-32 px-6 relative overflow-hidden z-10 border-t border-stone-200 bg-stone-100">
        <div className="max-w-4xl mx-auto text-center relative z-20">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-display font-bold text-stone-900 mb-8 tracking-tight"
          >
            Initialize your network.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-stone-600 text-xl md:text-2xl mb-12 font-normal max-w-2xl mx-auto"
          >
            Join thousands of students deploying their skills globally.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <Button size="lg" className="rounded-2xl bg-teal-600 hover:bg-teal-700 text-white px-10 h-16 text-xl w-full sm:w-auto font-semibold shadow-md transition-all hover:scale-105 cursor-pointer" onClick={() => router.push("/signup")}>
              Create Account
            </Button>
            <Button size="lg" variant="outline" className="rounded-2xl bg-white border border-stone-200 text-stone-700 hover:bg-stone-50 hover:text-stone-900 px-10 h-16 text-xl w-full sm:w-auto transition-all cursor-pointer shadow-sm" onClick={() => router.push("/explore")}>
              Browse Services
            </Button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
