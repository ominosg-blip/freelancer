"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { JobCard } from "@/components/ui/job-card";
import { FreelancerCard } from "@/components/ui/freelancer-card";
import { createClient } from "@/lib/supabase/client";
import { Job, Freelancer } from "@/lib/mock-data";

type Tab = "jobs" | "freelancers";

const categories = ["All", "Programming & Tech", "Graphics & Design", "Writing & Translation", "Video & Animation"];

export default function ExplorePage() {
  const [activeTab, setActiveTab] = useState<Tab>("jobs");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  
  const [jobs, setJobs] = useState<Job[]>([]);
  const [freelancers, setFreelancers] = useState<Freelancer[]>([]);
  const [loading, setLoading] = useState(true);

  const supabase = createClient();

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      
      // Fetch Services (Jobs)
      const { data: servicesData, error: servicesError } = await supabase
        .from('services')
        .select(`
          *,
          profiles:seller_id(full_name, avatar_url)
        `)
        .eq('status', 'active');
        
      if (!servicesError && servicesData) {
        // Map DB services to our Job interface
        const mappedJobs: Job[] = servicesData.map(s => ({
          id: s.id,
          title: s.title,
          description: s.description,
          budget: `$${s.price}`,
          skills: s.skills_required || [], // Use skills_required array or empty
          clientName: s.profiles?.full_name || "Anonymous Student",
          clientAvatar: s.profiles?.avatar_url || "ST",
          postedAt: new Date(s.created_at).toLocaleDateString(),
          // Passing raw data if we want to add an image later to JobCard
        }));
        setJobs(mappedJobs);
      }

      // Fetch Profiles (Freelancers)
      const { data: profilesData, error: profilesError } = await supabase
        .from('profiles')
        .select('*')
        .eq('is_seller', true);

      if (!profilesError && profilesData) {
        // Map DB profiles to Freelancer interface
        const mappedFreelancers: Freelancer[] = profilesData.map(p => ({
          id: p.id,
          name: p.full_name || "Unknown Student",
          role: p.role || "Student Freelancer",
          hourlyRate: p.hourly_rate ? `$${p.hourly_rate}/hr` : "Variable",
          skills: p.skills || [],
          avatar: p.avatar_url || "ST",
          rating: p.rating || 0.0,
          jobsCompleted: p.jobs_completed || 0,
        }));
        setFreelancers(mappedFreelancers);
      }

      setLoading(false);
    }

    fetchData();
  }, []);

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          job.description.toLowerCase().includes(searchQuery.toLowerCase());
    // Since our Job mock data doesn't currently store category directly on the interface, 
    // we would ideally filter by it. If category is "All", return true.
    return matchesSearch; 
  });

  const filteredFreelancers = freelancers.filter(freelancer => 
    freelancer.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    freelancer.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    freelancer.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen relative flex-1 bg-stone-50">
      <div className="container mx-auto px-6 max-w-7xl pt-24 pb-20 relative z-10">
        <motion.div 
          className="flex flex-col items-center text-center space-y-4 mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-stone-900 mb-4">
            Explore the <span className="text-teal-600">Network</span>
          </h1>
          <p className="text-lg text-stone-500 max-w-2xl font-normal">
            Find the perfect student talent for your next project, or discover hyper-specific services that match your needs.
          </p>
        </motion.div>

        {/* Search & Filter Bar */}
        <motion.div 
          className="flex flex-col md:flex-row gap-4 mb-10 items-center justify-between bg-white border border-stone-200 p-4 rounded-2xl shadow-sm"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="relative w-full md:max-w-md group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400 group-focus-within:text-teal-600 transition-colors" />
            <Input 
              placeholder={`Search for ${activeTab}...`} 
              className="pl-12 bg-stone-50 border-stone-200 text-stone-900 placeholder:text-stone-400 h-14 w-full rounded-xl focus:border-teal-500/50 focus:ring-4 focus:ring-teal-50 shadow-inner"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
            <Button variant="outline" className="border-stone-200 bg-white text-stone-600 gap-2 min-w-max h-12 rounded-xl hover:bg-stone-50 hover:text-stone-900">
              <Filter className="w-4 h-4" /> Filters
            </Button>
            {categories.map(cat => (
              <Button 
                key={cat}
                variant={activeCategory === cat ? "default" : "outline"}
                className={`min-w-max h-12 rounded-xl transition-all ${activeCategory === cat ? 'bg-teal-600 hover:bg-teal-700 text-white border-transparent' : 'border-stone-200 bg-white text-stone-600 hover:text-stone-900 hover:bg-stone-50'}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="bg-white p-1 rounded-full border border-stone-200 inline-flex shadow-sm">
            <button
              onClick={() => setActiveTab("jobs")}
              className={`px-8 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === "jobs" 
                  ? "bg-teal-50 text-teal-700 border border-teal-200 shadow-sm" 
                  : "text-stone-500 hover:text-stone-900"
              }`}
            >
              Browse Services
            </button>
            <button
              onClick={() => setActiveTab("freelancers")}
              className={`px-8 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === "freelancers" 
                  ? "bg-teal-50 text-teal-700 border border-teal-200 shadow-sm" 
                  : "text-stone-500 hover:text-stone-900"
              }`}
            >
              Browse Talent
            </button>
          </div>
        </div>

        {/* Grid Content */}
        {loading ? (
          <div className="flex justify-center py-24">
            <Loader2 className="w-10 h-10 text-teal-600 animate-spin" />
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {activeTab === "jobs" ? (
              <motion.div
                key="jobs"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredJobs.length > 0 ? (
                  filteredJobs.map((job, index) => (
                    <JobCard key={job.id} job={job} index={index} />
                  ))
                ) : (
                  <div className="col-span-full text-center py-20 text-stone-500">
                    No services found matching your criteria. Try adjusting the search.
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="freelancers"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {filteredFreelancers.length > 0 ? (
                  filteredFreelancers.map((freelancer, index) => (
                    <FreelancerCard key={freelancer.id} freelancer={freelancer} index={index} />
                  ))
                ) : (
                  <div className="col-span-full text-center py-20 text-stone-500">
                    No talent found matching your criteria. Try adjusting the search.
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        )}

      </div>
    </div>
  );
}