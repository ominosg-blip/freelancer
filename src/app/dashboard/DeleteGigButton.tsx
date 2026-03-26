"use client";

import { useTransition, useState } from "react";
import { Button } from "@/components/ui/button";
import { deleteService } from "./actions";
import { AlertCircle, Trash2 } from "lucide-react";

export default function DeleteGigButton({ gigId }: { gigId: string }) {
  const [isPending, startTransition] = useTransition();
  const [isOpen, setIsOpen] = useState(false);

  const handleDelete = () => {
    startTransition(async () => {
      try {
        await deleteService(gigId);
        setIsOpen(false);
      } catch (e: any) {
        alert(e.message || "Failed to delete gig");
      }
    });
  };

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        disabled={isPending}
        variant="outline"
        className="w-full text-red-500 hover:bg-red-50 hover:text-red-600 border-red-200 h-8 text-xs px-3 transition-colors"
      >
        {isPending ? "Deleting..." : "Delete"}
      </Button>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/50 backdrop-blur-sm">
          <div className="relative w-full max-w-md bg-white shadow-2xl rounded-2xl p-6 sm:p-8 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-6 ring-1 ring-red-100">
                <AlertCircle className="w-8 h-8 text-red-500" />
              </div>

              <h3 className="text-2xl font-display font-bold text-stone-900 mb-2">
                Delete Gig
              </h3>
              <p className="text-stone-500 mb-8 max-w-sm">
                Are you entirely sure you want to delete this service? This action is permanent and cannot be undone. All related reviews will also be removed.
              </p>

              <div className="flex w-full gap-3 sm:flex-row flex-col">
                <Button
                  onClick={() => setIsOpen(false)}
                  disabled={isPending}
                  variant="outline"
                  className="flex-1 rounded-xl h-12 border-stone-200 hover:bg-stone-50 text-stone-700 transition-colors"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleDelete}
                  disabled={isPending}
                  className="flex-1 rounded-xl h-12 bg-red-500 hover:bg-red-600 text-white transition-colors flex items-center justify-center gap-2"
                >
                  {isPending ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Trash2 className="w-4 h-4" />
                      Yes, Delete It
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
