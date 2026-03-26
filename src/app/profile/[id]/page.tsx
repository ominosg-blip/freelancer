import { createClient } from "@/lib/supabase/server";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { startConversation } from "@/app/dashboard/inbox/actions";
import Image from "next/image";

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const profileId = resolvedParams.id;
  const supabase = await createClient();

  // Get active user to see if this is their own profile
  const { data: { user } } = await supabase.auth.getUser();
  const isOwner = user?.id === profileId;

  // 1. Fetch user's profile info
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", profileId)
    .single();

  if (profileError || !profile) {
    return redirect("/explore"); // Redirect if not found
  }

  // 2. Fetch all active gigs created by this user with their reviews
  const { data: services } = await supabase
    .from("services")
    .select(`
      *,
      reviews (
        id,
        rating,
        comment,
        created_at,
        buyer:buyer_id (
          first_name,
          last_name
        )
      )
    `)
    .eq("seller_id", profileId)
    .order("created_at", { ascending: false });

  // Calculate overall metrics
  let totalReviews = 0;
  let totalRatingSum = 0;
  const allReviews: any[] = [];

  if (services) {
    services.forEach((service: any) => {
      if (service.reviews && Array.isArray(service.reviews)) {
        totalReviews += service.reviews.length;
        service.reviews.forEach((review: any) => {
          totalRatingSum += review.rating;
          // attach service title to review for context
          allReviews.push({ ...review, service_title: service.title });
        });
      }
    });
  }

  const averageRating = totalReviews > 0 ? (totalRatingSum / totalReviews).toFixed(1) : 0;
  
  // Sort reviews by date descending
  allReviews.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  return (
    <div className="min-h-screen bg-stone-50 font-sans flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-6xl mx-auto px-6 py-12 w-full">
        
        {/* Profile Header Card */}
        <div className="bg-white p-10 rounded-2xl shadow-sm border border-stone-200 mb-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
            <div className="w-32 h-32 rounded-full bg-teal-600 text-white flex items-center justify-center text-5xl font-display font-bold shadow-md relative overflow-hidden">
              {profile.avatar_url ? (
                <Image src={profile.avatar_url} alt="Avatar" fill className="object-cover" sizes="128px" />
              ) : (
                profile.first_name?.charAt(0) || "U"
              )}
            </div>
            <div>
              <h1 className="text-4xl font-display font-bold text-stone-900 mb-2">
                {profile.first_name} {profile.last_name}
              </h1>
              <p className="text-stone-500 text-lg flex items-center justify-center md:justify-start gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 2.5 0 0 1 0-5H20"/></svg>
                Student at {profile.university_email?.split('@')[1] || "University"}
              </p>
              
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-4">
                <div className="inline-flex items-center gap-2 bg-stone-100 text-stone-600 px-4 py-2 rounded-full text-sm font-bold">
                  Joined {new Date(profile.created_at || Date.now()).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </div>
                {totalReviews > 0 && (
                  <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold bg-amber-50 text-amber-900 border border-amber-200">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-amber-500">
                      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
                    </svg>
                    {averageRating} ({totalReviews} Reviews)
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Contact Action */}
          {!isOwner && user && (
            <div className="shrink-0">
              <form action={async () => {
                "use server";
                await startConversation(profileId);
              }}>
                <Button type="submit" className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-8 py-6 rounded-xl shadow-md text-lg flex items-center gap-3 w-full md:w-auto">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                  Contact Me
                </Button>
              </form>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content: Services */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Bio Section */}
            {profile.bio && (
              <div className="bg-white p-8 rounded-2xl border border-stone-200 shadow-sm mb-8">
                <h2 className="text-xl font-display font-bold text-stone-900 mb-4">About Me</h2>
                <div className="text-stone-600 leading-relaxed whitespace-pre-wrap">
                  {profile.bio}
                </div>
              </div>
            )}

            <h2 className="text-2xl font-display font-bold text-stone-900 border-b border-stone-200 pb-2">
              Gigs by {profile.first_name}
            </h2>

            {(!services || services.length === 0) ? (
              <div className="bg-white p-10 rounded-2xl border border-stone-200 text-center text-stone-500">
                This user hasn't posted any gigs yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {services.map((service: any) => (
                  <Link href={`/explore/${service.id}`} key={service.id} className="group block h-full">
                    <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden hover:shadow-lg transition-all hover:border-teal-600 flex flex-col h-full relative">
                      {service.image_url ? (
                        <div className="w-full aspect-video relative bg-stone-100">
                          <Image src={service.image_url} alt={service.title} fill sizes="(max-width: 768px) 100vw, 300px" className="object-cover" />
                        </div>
                      ) : (
                        <div className="w-full aspect-video bg-stone-100 flex items-center justify-center text-stone-400">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
                        </div>
                      )}
                      <div className="p-5 flex flex-col flex-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2 py-1 rounded w-fit mb-3">
                          {service.category}
                        </span>
                        <h3 className="text-lg font-bold text-stone-900 mb-2 group-hover:text-teal-600 transition-colors line-clamp-2">
                          {service.title}
                        </h3>
                        <div className="mt-auto pt-4 border-t border-stone-100 flex items-center justify-between">
                          <div className="text-xs font-medium text-stone-500 flex items-center gap-1">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                            {service.delivery_days} Days
                          </div>
                          <div className="text-lg font-bold text-stone-900">
                            ${service.price}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar: Reviews */}
          <div className="space-y-6">
            <h2 className="text-2xl font-display font-bold text-stone-900 border-b border-stone-200 pb-2">
              Recent Reviews
            </h2>
            {allReviews.length === 0 ? (
              <div className="bg-white p-6 rounded-2xl border border-stone-200 text-center text-stone-500 italic">
                No reviews yet.
              </div>
            ) : (
              <div className="space-y-4">
                {allReviews.slice(0, 5).map((review) => (
                  <div key={review.id} className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center font-bold text-stone-600 text-xs shadow-sm border border-stone-200">
                        {review.buyer?.first_name?.charAt(0) || "U"}
                      </div>
                      <div>
                        <p className="font-bold text-stone-900 text-sm leading-tight">{review.buyer?.first_name} {review.buyer?.last_name}</p>
                        <div className="flex text-amber-500 gap-0.5 mt-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={i < review.rating ? "currentColor" : "none"} stroke={i < review.rating ? "none" : "currentColor"} className="w-3 h-3 text-amber-500">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                            </svg>
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-stone-700 text-sm leading-relaxed mt-2 line-clamp-3">"{review.comment}"</p>
                    <p className="text-xs text-stone-400 mt-3 truncate border-t border-stone-100 pt-2">
                       Gig: <span className="font-medium text-stone-500">{review.service_title}</span>
                    </p>
                  </div>
                ))}
                {allReviews.length > 5 && (
                  <p className="text-center text-sm text-stone-500 font-medium pt-2">
                    + {allReviews.length - 5} more reviews
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

      </main>
      <Footer />
    </div>
  );
}