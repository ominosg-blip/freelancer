import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { placeOrder } from "./actions";
import { startConversation } from "@/app/dashboard/inbox/actions";

export default async function GigDetailsPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedParams = await params;
  const resolvedSearch = await searchParams;
  const gigId = resolvedParams.id;
  const errorMessage = resolvedSearch?.message;
  
  const supabase = await createClient();

  // Fetch the active user to see if they are the seller
  const { data: { user } } = await supabase.auth.getUser();

  // Fetch the gig and the seller's profile
  const { data: service, error } = await supabase
    .from("services")
    .select(`
      *,
      profiles (
        first_name,
        last_name,
        university_email
      ),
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
    .eq("id", gigId)
    .single();

  if (error || !service) {
    return redirect("/explore");
  }

  // Double check the IDs for debugging purposes
  console.log("LOGGED IN USER ID:", user?.id);
  console.log("SELLER ID:", service.seller_id);

  const isOwner = user?.id === service.seller_id;
  const reviews = service.reviews || [];
  const averageRating = reviews.length > 0 
    ? (reviews.reduce((acc: number, rev: any) => acc + rev.rating, 0) / reviews.length).toFixed(1)
    : 0;

  return (
    <div className="min-h-screen bg-stone-50 font-sans flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto px-6 py-12 w-full">
        {/* Back Button */}
        <Link href="/explore" className="text-stone-500 hover:text-stone-900 mb-8 inline-flex items-center gap-2 font-medium">
          ← Back to Explore
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Main Content (Left Side) */}
          <div className="md:col-span-2 space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1.5 rounded-md mb-4 inline-block">
                {service.category}
              </span>
              <h1 className="text-4xl font-display font-bold text-stone-900 mt-2 mb-4 leading-tight">
                {service.title}
              </h1>

              {reviews.length > 0 && (
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex text-amber-500">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="font-bold text-stone-900">{averageRating}</span>
                  <span className="text-stone-500">({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})</span>
                </div>
              )}

              {service.image_url && (
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden mb-8 border border-stone-200">
                  <Image 
                    src={service.image_url} 
                    alt={service.title} 
                    fill 
                    sizes="(max-width: 1200px) 100vw, 1200px"
                    className="object-cover"
                    priority
                  />
                </div>
              )}

              {/* Seller Info Strip */}
              <div className="flex items-center justify-between py-4 border-y border-stone-200">
                <Link href={`/profile/${service.seller_id}`} className="group flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-lg font-bold text-stone-600 group-hover:bg-teal-100 group-hover:text-teal-700 transition-colors">
                    {service.profiles?.first_name?.charAt(0) || "S"}
                  </div>
                  <div>
                    <p className="font-bold text-stone-900 group-hover:text-teal-700 transition-colors">
                      {service.profiles?.first_name} {service.profiles?.last_name}
                    </p>
                    <p className="text-sm text-stone-500">
                      Trusted Student Freelancer
                    </p>
                  </div>
                </Link>
                
                {!isOwner && user && (
                  <form action={async () => {
                    "use server";
                    await startConversation(service.seller_id);
                  }}>
                    <Button variant="outline" type="submit" className="border-stone-200 text-stone-900 hover:bg-stone-50 rounded-xl font-medium flex items-center gap-2">
                       <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                      Contact Seller
                    </Button>
                  </form>
                )}
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-2xl font-bold text-stone-900 mb-4">About This Gig</h2>
              <div className="prose prose-stone max-w-none text-stone-600 leading-relaxed whitespace-pre-wrap">
                {service.description}
              </div>
            </div>

            {/* Reviews Section */}
            <div className="pt-10 border-t border-stone-200">
              <h2 className="text-2xl font-bold text-stone-900 mb-6">Reviews</h2>
              {reviews.length === 0 ? (
                <p className="text-stone-500 italic">No reviews yet for this service.</p>
              ) : (
                <div className="space-y-6">
                  {reviews.map((review: any) => (
                    <div key={review.id} className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center font-bold text-stone-600">
                          {review.buyer?.first_name?.charAt(0) || "U"}
                        </div>
                        <div>
                          <p className="font-bold text-stone-900">{review.buyer?.first_name} {review.buyer?.last_name}</p>
                          <div className="flex text-amber-500 gap-1 mt-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={i < review.rating ? "currentColor" : "none"} stroke={i < review.rating ? "none" : "currentColor"} className="w-4 h-4 text-amber-500">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-stone-700 leading-relaxed">{review.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sticky Checkout Card (Right Side) */}
          <div className="relative">
            <div className="sticky top-24 bg-white p-8 rounded-2xl shadow-lg border border-stone-200">
              {errorMessage && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-medium">
                  {errorMessage}
                </div>
              )}
              
              <div className="flex justify-between items-center mb-6">
                <span className="text-3xl font-display font-bold text-stone-900">${service.price}</span>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-2 text-stone-600">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  <span className="font-medium">{service.delivery_days} Days Delivery</span>
                </div>
                <div className="flex items-center gap-2 text-stone-600">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                  <span className="font-medium">1 Revision Included</span>
                </div>
              </div>

              {isOwner ? (
                <div className="bg-stone-100 text-stone-600 text-center p-4 rounded-xl font-medium border border-stone-200">
                  This is your own active gig.
                </div>
              ) : (
                <form action={placeOrder}>
                  <input type="hidden" name="serviceId" value={service.id} />
                  <Button type="submit" className="w-full h-14 bg-teal-600 hover:bg-teal-700 text-white font-bold text-lg rounded-xl transition-all shadow-md">
                    Continue to Buy
                  </Button>
                </form>
              )}

              <p className="text-center text-xs text-stone-400 mt-4 leading-relaxed">
                You won't be charged until the seller accepts the formal order.
              </p>
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}