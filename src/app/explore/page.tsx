import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { LiveSearch } from "@/components/ui/live-search";
import { ExploreFilters } from "@/components/explore/ExploreFilters";

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const supabase = await createClient();
  const resolvedSearch = await searchParams;
  
  const searchQuery = resolvedSearch?.q as string;
  const categoryFilter = resolvedSearch?.category as string;
  const maxPrice = resolvedSearch?.maxPrice as string;
  const deliveryDays = resolvedSearch?.deliveryDays as string;
  const sort = resolvedSearch?.sort as string;

  // Build the Supabase query dynamically based on search/filters
  let query = supabase
    .from("services")
    .select(`
      *,
      profiles (
        first_name,
        last_name,
        university_email
      ),
      reviews (
        rating
      )
    `);

  if (searchQuery) {
    // Basic ilike search on title or description
    query = query.or(`title.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`);
  }

  if (categoryFilter && categoryFilter !== "All") {
    query = query.eq("category", categoryFilter);
  }

  if (maxPrice && !isNaN(Number(maxPrice))) {
    query = query.lte("price", Number(maxPrice));
  }

  if (deliveryDays && !isNaN(Number(deliveryDays))) {
    query = query.lte("delivery_days", Number(deliveryDays));
  }

  // Apply sorting
  if (sort === "price_asc") {
    query = query.order("price", { ascending: true });
  } else if (sort === "price_desc") {
    query = query.order("price", { ascending: false });
  } else {
    // Default: newest
    query = query.order("created_at", { ascending: false });
  }

  const { data: services, error } = await query;

  if (error) {
    console.error("Error fetching services:", error);
  }

  return (
    <div className="min-h-screen bg-stone-50 font-sans flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-6 py-12 w-full">
        <div className="mb-12">
          <h1 className="text-4xl font-display font-bold text-stone-900 mb-4">Explore Services</h1>
          <p className="text-stone-500 text-lg max-w-2xl mb-8">
            Discover peer talent. Hire verified students from your university and beyond for your projects.
          </p>

          {/* Search Bar */}
          <LiveSearch 
            initialQuery={searchQuery || ""} 
            placeholder="Search for 'Python Tutor', 'Logo Design'..." 
            action="/explore"
          />
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-72 flex-shrink-0">
            <ExploreFilters />
          </aside>

          {/* Main Content Area */}
          <div className="flex-1">
            {/* Categories */}
            <div className="flex gap-3 mb-8 overflow-x-auto pb-4">
              <Link href={`/explore${searchQuery ? `?q=${searchQuery}` : ''}`}>
                <Button variant="outline" className={`rounded-full ${!categoryFilter || categoryFilter === "All" ? 'bg-stone-900 text-white hover:bg-stone-800' : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'}`}>All</Button>
              </Link>
              <Link href={`/explore?category=Programming & Tech${searchQuery ? `&q=${searchQuery}` : ''}`}>
                <Button variant="outline" className={`rounded-full ${categoryFilter === "Programming & Tech" ? 'bg-stone-900 text-white hover:bg-stone-800' : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'}`}>Programming & Tech</Button>
              </Link>
              <Link href={`/explore?category=Writing & Translation${searchQuery ? `&q=${searchQuery}` : ''}`}>
                <Button variant="outline" className={`rounded-full ${categoryFilter === "Writing & Translation" ? 'bg-stone-900 text-white hover:bg-stone-800' : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'}`}>Writing & Translation</Button>
              </Link>
              <Link href={`/explore?category=Graphics & Design${searchQuery ? `&q=${searchQuery}` : ''}`}>
                <Button variant="outline" className={`rounded-full ${categoryFilter === "Graphics & Design" ? 'bg-stone-900 text-white hover:bg-stone-800' : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'}`}>Graphics & Design</Button>
              </Link>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services && services.length > 0 ? (
            services.map((service) => (
              <Link href={`/explore/${service.id}`} key={service.id} className="block group">
                <div className="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm transition-all duration-200 hover:shadow-md hover:border-stone-300 h-full flex flex-col">
                  {/* Gig Thumbnail */}
                  <div className="h-48 bg-stone-100 relative items-center justify-center border-b border-stone-100 overflow-hidden w-full flex group-hover:bg-stone-200 transition-colors">
                    {service.image_url ? (
                      <Image 
                        src={service.image_url} 
                        alt={service.title} 
                        fill 
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    ) : (
                      <span className="text-stone-400 font-medium z-10">{service.category}</span>
                    )}
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2 py-1 rounded-md">
                        {service.category}
                      </span>
                    </div>
                    
                    <h3 className="font-bold text-lg text-stone-900 mb-2 line-clamp-2 leading-tight">
                      {service.title}
                    </h3>
                    
                    <div className="mt-auto pt-4 flex items-center justify-between border-t border-stone-100">
                      
                      {/* Using object tag to allow a link inside a link hack in HTML */}
                      <object>
                        <Link href={`/profile/${service.seller_id}`} className="flex items-center gap-2 hover:opacity-75 transition-opacity px-1 -mx-1 py-1 -my-1 rounded relative z-20">
                          <div className="w-6 h-6 rounded-full bg-stone-200 flex items-center justify-center text-xs font-bold text-stone-600">
                            {service.profiles?.first_name?.charAt(0) || "S"}
                          </div>
                          <span className="text-sm font-medium text-stone-600">
                            {service.profiles?.first_name || "Student"}
                          </span>
                        </Link>
                      </object>

                      <span className="font-display font-bold text-xl text-stone-900 pointer-events-none">
                        ${service.price}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full text-center py-20 bg-white rounded-2xl border border-stone-200 border-dashed">
              <h3 className="text-xl font-bold text-stone-900 mb-2">No services found</h3>
              <p className="text-stone-500 mb-6">Be the first to post a service on SkillForge!</p>
              <Link href="/dashboard/create-gig">
                <Button className="bg-teal-600 text-white hover:bg-teal-700">Post a Service</Button>
              </Link>
            </div>
          )}
        </div>
          </div>
        </div>
      </main>
    </div>
  );
}