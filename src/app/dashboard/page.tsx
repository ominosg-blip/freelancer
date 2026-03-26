import Link from "next/link";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Image from "next/image";
import DeleteGigButton from "./DeleteGigButton";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/login");
  }

  // Fetch metrics & gigs
  const [
    { count: activeOrders },
    { data: myGigs },
    { data: completedOrders }
  ] = await Promise.all([
    supabase.from("orders").select("*", { count: "exact", head: true }).eq("seller_id", user.id).neq("status", "completed"),
    supabase.from("services").select("*, reviews(rating)").eq("seller_id", user.id).order("created_at", { ascending: false }),
    supabase.from("orders").select("price").eq("seller_id", user.id).eq("status", "completed")
  ]);

  // Calculate stats
  const totalGigs = myGigs?.length || 0;
  const earnings = completedOrders?.reduce((sum, order) => sum + Number(order.price), 0) || 0;

  return (
    <div className="p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-display font-bold text-stone-900">Your Dashboard</h1>
            <p className="text-stone-500 text-lg mt-1">Welcome back to SkillForge.</p>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <Link href="/dashboard/create-gig" className="w-full md:w-auto">
              <Button className="w-full md:w-auto bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-full px-6 shadow-sm flex items-center justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                Post a New Service
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          <Link href="/dashboard/orders" className="group block">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 hover:border-teal-400 hover:shadow-md transition-all h-full">
              <h3 className="font-bold text-stone-900 mb-2">Active Received Orders</h3>
              <p className="text-4xl font-display font-bold text-teal-600">{activeOrders || 0}</p>
            </div>
          </Link>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200">
            <h3 className="font-bold text-stone-900 mb-2">My Services</h3>
            <p className="text-4xl font-display font-bold text-stone-900">{totalGigs}</p>
          </div>
          <div className="bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-800 text-white">
            <h3 className="font-bold text-stone-300 mb-2">Total Earnings</h3>
            <p className="text-4xl font-display font-bold text-white">${earnings.toFixed(2)}</p>
          </div>
        </div>

        {/* Manage Gigs Section */}
        <div className="mt-12 md:mt-16">
          <div className="flex items-center mb-6 border-b border-stone-200 pb-4">
            <h2 className="text-2xl font-display font-bold text-stone-900">
              Manage Your Gigs
            </h2>
          </div>

          {!myGigs || myGigs.length === 0 ? (
            <div className="bg-white border border-stone-200 rounded-2xl p-12 text-center text-stone-500 shadow-sm">
              <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
              </div>
              <p className="text-lg">You haven't posted any services yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5">
              {myGigs.map((gig) => {
                // Calculate gig's average rating
                const reviews = gig.reviews || [];
                const avgRating = reviews.length > 0
                  ? (reviews.reduce((acc: number, rev: any) => acc + rev.rating, 0) / reviews.length).toFixed(1)
                  : "New";

                return (
                  <div key={gig.id} className="bg-white border border-stone-200 rounded-2xl p-5 flex flex-col sm:flex-row gap-5 items-center shadow-sm hover:shadow-md transition-shadow">
                    {gig.image_url ? (
                      <div className="w-full sm:w-32 h-40 sm:h-24 relative rounded-xl overflow-hidden flex-shrink-0">
                        <Image src={gig.image_url} alt={gig.title} fill className="object-cover" sizes="(max-width: 640px) 100vw, 128px" />
                      </div>
                    ) : (
                      <div className="w-full sm:w-32 h-40 sm:h-24 bg-stone-100 rounded-xl flex items-center justify-center text-stone-400 font-bold flex-shrink-0">
                        No Image
                      </div>
                    )}

                    <div className="flex-1 min-w-0 w-full">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">{gig.category}</p>
                          <Link href={`/explore/${gig.id}`} className="font-bold text-lg text-stone-900 hover:text-teal-600 line-clamp-2 sm:line-clamp-1 block transition-colors">
                            {gig.title}
                          </Link>
                        </div>
                        <div className="text-right hidden sm:block">
                          <p className="font-display font-bold text-xl text-stone-900">${gig.price}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-sm mt-3">
                        <span className="flex items-center gap-1 text-amber-600 font-bold bg-amber-50 px-2 py-0.5 rounded-md">
                          ★ {avgRating} {reviews.length > 0 && <span className="text-amber-600/70 font-normal">({reviews.length})</span>}
                        </span>
                        <span className="text-stone-500 flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                          {gig.delivery_days} Days Delivery
                        </span>
                        <div className="sm:hidden ml-auto font-display font-bold text-lg text-stone-900">
                          ${gig.price}
                        </div>
                      </div>
                    </div>

                    <div className="flex sm:flex-col flex-row gap-2 border-t sm:border-t-0 sm:border-l border-stone-100 pt-4 sm:pt-0 sm:pl-5 sm:ml-2 w-full sm:w-auto mt-2 sm:mt-0">
                      <Link href={`/dashboard/edit-gig/${gig.id}`} className="flex-1 sm:flex-none">
                        <Button
                          variant="outline"
                          className="w-full text-stone-600 hover:bg-stone-50 hover:text-stone-900 border-stone-200 h-8 text-xs px-3 font-medium transition-colors"
                        >
                          Edit
                        </Button>
                      </Link>
                      <div className="flex-1 sm:flex-none flex w-full">
                        <DeleteGigButton gigId={gig.id} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}