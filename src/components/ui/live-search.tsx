"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useState, useEffect, useTransition, useRef } from "react";
import { Button } from "./button";
import { SlidersHorizontal } from "lucide-react";
import { ExploreFilters } from "@/components/explore/ExploreFilters";

export function LiveSearch({ 
  initialQuery = "", 
  placeholder = "Search...",
  action = "/explore"
}: { 
  initialQuery?: string;
  placeholder?: string;
  action?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(initialQuery);
  const [isPending, startTransition] = useTransition();
  const [showFilters, setShowFilters] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowFilters(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Let the user still submit manually if they want, but intercept it
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUrl(query);
  };

  const updateUrl = (newQuery: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (newQuery) {
      params.set("q", newQuery);
    } else {
      params.delete("q");
    }
    
    // Instead of pushing, we use replace with scroll: false to prevent jumping
    // Using startTransition provides smooth UI feedback in Next.js App Router
    startTransition(() => {
      router.replace(`${action}?${params.toString()}`, { scroll: false });
    });
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      // Only push if the query differs from the current URL parameter
      const currentQ = searchParams.get("q") || "";
      if (query !== currentQ) {
        updateUrl(query);
      }
    }, 400); // 400ms debounce

    return () => clearTimeout(timeoutId);
  }, [query, searchParams, action]); // eslint-disable-line react-hooks/exhaustive-deps

  // Sync initial query if the URL changes externally (like clicking a category filter)
  useEffect(() => {
    const currentQ = searchParams.get("q") || "";
    if (currentQ !== query) {
      setQuery(currentQ);
    }
  }, [searchParams]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="relative max-w-2xl w-full" ref={dropdownRef}>
      <form onSubmit={handleSubmit} action={action} method="GET" className="flex gap-2 w-full relative">
        <div className="relative flex-1">
          <input
            type="text"
            name="q"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="w-full px-4 pr-14 py-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white transition-all shadow-sm"
          />
          {/* Loading Spinner for Real-Time feedback */}
          {isPending ? (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 bg-white pl-2">
              <div className="w-5 h-5 border-2 border-stone-200 border-t-teal-600 rounded-full animate-spin" />
            </div>
          ) : (
            <div className="absolute right-2 top-1/2 -translate-y-1/2">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className={`rounded-full h-8 w-8 transition-colors ${showFilters ? 'text-teal-600 bg-teal-50' : 'text-stone-400 hover:text-teal-600 hover:bg-teal-50'}`}
                onClick={() => setShowFilters(!showFilters)}
                title="Filters"
              >
                <SlidersHorizontal className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>

        <Button type="submit" disabled={isPending} className="bg-teal-600 hover:bg-teal-700 text-white rounded-xl px-6 h-auto shadow-sm">
          Search
        </Button>
      </form>

      {/* Filter Dropdown */}
      {showFilters && (
        <div className="absolute top-full right-0 left-0 mt-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="max-h-[70vh] overflow-y-auto rounded-2xl shadow-xl shadow-stone-900/5 bg-white border border-stone-200 p-1">
            <ExploreFilters />
          </div>
        </div>
      )}
    </div>
  );
}
