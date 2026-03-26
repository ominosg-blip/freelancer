import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-stone-50 border-t border-stone-200 pt-16 pb-8 px-6 mt-auto">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          <div className="col-span-2">
            <Link href="/" className="font-display font-bold text-2xl tracking-tight text-stone-900 inline-block mb-4">
              Skill<span className="text-teal-600">Forge</span>
            </Link>
            <p className="text-stone-500 max-w-sm mb-6">
              The trustworthy, minimal, and secure way to hire talent on campus. Empowering student freelancers to build their careers while studying.
            </p>
          </div>
          
          <div>
            <h3 className="font-bold text-stone-900 mb-4">For Clients</h3>
            <ul className="space-y-3">
              <li><Link href="/explore" className="text-stone-500 hover:text-teal-600 transition-colors">Find Services</Link></li>
              <li><Link href="/explore?category=Programming %26 Tech" className="text-stone-500 hover:text-teal-600 transition-colors">Tech Portfolio</Link></li>
              <li><Link href="/explore?category=Graphics %26 Design" className="text-stone-500 hover:text-teal-600 transition-colors">Design Talent</Link></li>
              <li><Link href="/signup" className="text-stone-500 hover:text-teal-600 transition-colors">Sign Up</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-stone-900 mb-4">For Students</h3>
            <ul className="space-y-3">
              <li><Link href="/dashboard/create-gig" className="text-stone-500 hover:text-teal-600 transition-colors">Become a Seller</Link></li>
              <li><Link href="/dashboard/earnings" className="text-stone-500 hover:text-teal-600 transition-colors">Earnings</Link></li>
              <li><Link href="/dashboard" className="text-stone-500 hover:text-teal-600 transition-colors">Seller Dashboard</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-stone-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-stone-400">
          <p>© {new Date().getFullYear()} SkillForge. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-stone-900 transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-stone-900 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-stone-900 transition-colors">Help Center</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}