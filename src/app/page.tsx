import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HomeClient } from "@/components/home/HomeClient";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-teal-500/30 overflow-x-hidden">
      <Navbar />

      <HomeClient />

      <div className="bg-white border-t border-stone-200 relative z-10 flex-shrink-0">
        <Footer />
      </div>
    </div>
  );
}
