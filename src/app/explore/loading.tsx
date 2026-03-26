import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Skeleton } from "@/components/ui/skeleton";

export default function ExploreLoading() {
  return (
    <div className="min-h-screen bg-stone-50 font-sans flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-6 py-12 w-full">
        <div className="mb-12">
          <Skeleton className="h-10 w-64 mb-4" />
          <Skeleton className="h-6 w-96 mb-8" />
          <Skeleton className="h-14 w-full max-w-2xl rounded-xl" />
        </div>

        <div className="flex flex-col gap-8">
          <div className="flex-1">
            {/* Categories Skeleton */}
            <div className="flex gap-3 mb-8 overflow-x-auto pb-4">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-10 w-28 rounded-full flex-shrink-0" />
              ))}
            </div>

            {/* Services Grid Skeleton */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden border border-stone-200 flex flex-col h-[380px]">
                  <Skeleton className="h-48 w-full rounded-none" />
                  <div className="p-6 flex-1 flex flex-col gap-4">
                    <Skeleton className="h-5 w-24" />
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-6 w-2/3" />
                    <div className="mt-auto pt-4 flex justify-between items-center border-t border-stone-100">
                      <div className="flex gap-2 items-center">
                         <Skeleton className="h-6 w-6 rounded-full" />
                         <Skeleton className="h-4 w-20" />
                      </div>
                      <Skeleton className="h-6 w-12" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
