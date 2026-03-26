import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() {
  return (
    <div className="p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <Skeleton className="h-12 w-64 mb-2" />
            <Skeleton className="h-6 w-48" />
          </div>
          <Skeleton className="h-12 w-full md:w-48 rounded-full" />
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden min-h-[400px] p-8">
          <div className="space-y-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex gap-6 items-center flex-col md:flex-row border-b border-stone-100 pb-6 last:border-0">
                <Skeleton className="h-24 w-32 rounded-xl shrink-0" />
                <div className="flex-1 space-y-3 w-full">
                  <div className="flex justify-between items-start">
                    <Skeleton className="h-6 w-1/3" />
                    <Skeleton className="h-6 w-20 rounded-full" />
                  </div>
                  <Skeleton className="h-4 w-1/4" />
                  <div className="flex gap-4 pt-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-4 w-24" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
