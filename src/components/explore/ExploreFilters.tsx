"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";

export function ExploreFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Local state for debounced inputs
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");
  const [deliveryDays, setDeliveryDays] = useState(searchParams.get("deliveryDays") || "");
  
  // Update URL function
  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(name, value);
      } else {
        params.delete(name);
      }
      return params.toString();
    },
    [searchParams]
  );

  const applyFilter = (name: string, value: string) => {
    router.push(pathname + "?" + createQueryString(name, value));
  };

  const handlePriceBlur = () => {
    applyFilter("maxPrice", maxPrice);
  };
  
  const handlePriceKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      applyFilter("maxPrice", maxPrice);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 sticky top-24">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-stone-900 text-lg">Filters</h3>
        {Array.from(searchParams.keys()).some(k => k !== 'q' && k !== 'category') && (
          <button 
            onClick={() => {
                const params = new URLSearchParams(searchParams.toString());
                params.delete("maxPrice");
                params.delete("deliveryDays");
                params.delete("sort");
                setMaxPrice("");
                router.push(pathname + "?" + params.toString());
            }}
            className="text-xs text-stone-500 hover:text-teal-600 font-medium"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="space-y-6">
        <div>
           <label className="block text-sm font-bold text-stone-700 mb-2">Sort By</label>
           <select 
             value={searchParams.get("sort") || "newest"}
             onChange={(e) => applyFilter("sort", e.target.value)}
             className="w-full bg-stone-50 border border-stone-200 text-stone-700 text-sm rounded-xl focus:ring-teal-500 focus:border-teal-500 block p-2.5 h-10"
           >
             <option value="newest">Newest Arrivals</option>
             <option value="price_asc">Price: Low to High</option>
             <option value="price_desc">Price: High to Low</option>
           </select>
        </div>

        <div className="border-t border-stone-100 pt-6">
          <label className="block text-sm font-bold text-stone-700 mb-2">Maximum Price ($)</label>
          <div className="flex items-center gap-2">
            <input 
              type="number" 
              placeholder="e.g. 50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              onBlur={handlePriceBlur}
              onKeyDown={handlePriceKeyDown}
              className="w-full bg-stone-50 border border-stone-200 text-stone-900 text-sm rounded-xl focus:ring-teal-500 focus:border-teal-500 block p-2.5 outline-none px-3"
            />
            <Button 
                variant="outline" 
                size="sm" 
                onClick={() => applyFilter("maxPrice", maxPrice)}
                className="h-[42px] border-stone-200 text-stone-600 rounded-xl"
            >
              Set
            </Button>
          </div>
        </div>

        <div className="border-t border-stone-100 pt-6">
           <label className="block text-sm font-bold text-stone-700 mb-2">Delivery Time</label>
           <select 
             value={searchParams.get("deliveryDays") || ""}
             onChange={(e) => applyFilter("deliveryDays", e.target.value)}
             className="w-full bg-stone-50 border border-stone-200 text-stone-700 text-sm rounded-xl focus:ring-teal-500 focus:border-teal-500 block p-2.5 h-10"
           >
             <option value="">Any Time</option>
             <option value="1">Express: 24 Hours</option>
             <option value="3">Up to 3 Days</option>
             <option value="7">Up to 7 Days</option>
           </select>
        </div>
      </div>
    </div>
  );
}