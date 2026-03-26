import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { DashboardNav } from "./DashboardNav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-stone-50 font-sans flex flex-col">
      <Navbar />
      <DashboardNav />
      {/* The main content area where child routes are rendered. Note we removed p-10 from here because individual pages might have their own padding, but we can standardize if needed */}
      <main className="flex-1 w-full">
        {children}
      </main>
      <Footer />
    </div>
  );
}