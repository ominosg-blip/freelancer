import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Skeleton } from "@/components/ui/skeleton";

export default function GigLoading() {
  return (
    <div className="min-h-screen bg-stone-50 font-sans flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-6 py-12 w-full">
        {/* Breadcrumb Skeleton */}
        <Skeleton className="h-4 w-48 mb-8" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <Skeleton className="h-10 w-full mb-4" />
              <Skeleton className="h-10 w-3/4 mb-6" />
              
              <div className="flex items-center gap-4">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-4 w-24" />
                </div>
              </div>
            </div>

            {/* Image Skeleton */}
            <Skeleton className="w-full aspect-video rounded-2xl" />

            {/* Description Skeleton */}
            <div className="space-y-4 pt-6 mt-8 border-t border-stone-200">
              <Skeleton className="h-8 w-40 mb-4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          </div>

          {/* Sticky Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-2xl border border-stone-200 shadow-xl shadow-stone-900/5 sticky top-24">
              <div className="flex justify-between items-center mb-6 border-b border-stone-100 pb-6">
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-10 w-20" />
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex gap-3">
                  <Skeleton className="h-5 w-5 rounded-full" />
                  <Skeleton className="h-5 w-32" />
                </div>
                <div className="flex gap-3">
                  <Skeleton className="h-5 w-5 rounded-full" />
                  <Skeleton className="h-5 w-24" />
                </div>
              </div>
              
              <Skeleton className="h-14 w-full rounded-xl mb-4" />
              <div className="flex justify-center flex-col items-center gap-2">
                 <Skeleton className="h-12 w-2/3 rounded-xl" />
                 <Skeleton className="h-3 w-40" />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
