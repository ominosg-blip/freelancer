"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { updateOrderStatus } from "../actions"; // from parent dir
import { useRouter } from "next/navigation";

export default function OrderActions({
  orderId,
  status,
  isSeller,
  isBuyer
}: {
  orderId: string;
  status: string;
  isSeller: boolean;
  isBuyer: boolean;
}) {
  const [isUpdating, setIsUpdating] = useState(false);
  const router = useRouter();

  async function handleStatusChange(newStatus: string) {
    setIsUpdating(true);
    try {
      await updateOrderStatus(orderId, newStatus);
      router.refresh(); // Refresh the page to get the latest status
    } catch (error) {
      console.error(error);
      alert("Failed to update status");
    } finally {
      setIsUpdating(false);
    }
  }

  // Seller Dashboard
  if (isSeller) {
    return (
      <div className="bg-stone-50 p-6 rounded-2xl border border-stone-200">
        <h3 className="font-bold text-stone-900 mb-2">Seller Actions</h3>
        <p className="text-stone-500 text-sm mb-6">Manage the progression of this order.</p>
        
        <div className="flex flex-wrap gap-4">
          {status === "pending" && (
            <Button onClick={() => handleStatusChange("in_progress")} disabled={isUpdating} className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-6">
              Start Working
            </Button>
          )}
          
          {status === "in_progress" && (
            <Button onClick={() => handleStatusChange("delivered")} disabled={isUpdating} className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl px-6 shadow-sm shadow-purple-200">
              Deliver Final Work
            </Button>
          )}
          
          {status === "delivered" && (
            <div className="text-purple-700 font-medium bg-purple-50 p-4 rounded-xl border border-purple-100 flex-1">
              🎉 Work delivered! Waiting for the buyer to review and accept the delivery.
            </div>
          )}

          {status === "completed" && (
            <div className="text-teal-700 font-medium bg-teal-50 p-4 rounded-xl border border-teal-100 flex-1">
              ✅ Order completed! The buyer has accepted your work.
            </div>
          )}
        </div>
      </div>
    );
  }

  // Buyer Dashboard
  if (isBuyer) {
    return (
      <div className="bg-stone-50 p-6 rounded-2xl border border-stone-200">
         <h3 className="font-bold text-stone-900 mb-2">Buyer Actions</h3>
         <p className="text-stone-500 text-sm mb-6">Review progress and accept final deliverables.</p>
         
         <div className="flex flex-wrap gap-4">
           {status === "pending" && (
             <div className="text-amber-700 font-medium bg-amber-50 p-4 rounded-xl border border-amber-100 flex-1">
               Waiting for the seller to start working.
             </div>
           )}

           {status === "in_progress" && (
             <div className="text-blue-700 font-medium bg-blue-50 p-4 rounded-xl border border-blue-100 flex-1 whitespace-pre-wrap">
               ⏳ The seller is currently working on your order. 
             </div>
           )}
           
           {status === "delivered" && (
             <div className="space-y-4 w-full">
               <div className="text-purple-700 border border-purple-200 bg-purple-50 p-4 rounded-xl flex items-center gap-3">
                 <span className="text-xl">📦</span>
                 <span>The seller has delivered the work! Please review it.</span>
               </div>
               <div className="flex gap-4">
                  <Button onClick={() => handleStatusChange("completed")} disabled={isUpdating} className="bg-teal-600 hover:bg-teal-700 text-white rounded-xl px-8 shadow-md">
                    Accept Delivery & Complete
                  </Button>
               </div>
             </div>
           )}

           {status === "completed" && (
             <div className="text-teal-700 font-medium bg-teal-50 p-4 rounded-xl border border-teal-100 flex-1">
               ✅ Order completed! Thank you for using SkillForge.
             </div>
           )}
         </div>
      </div>
    );
  }

  return null;
}
// ts-force-cache-clear
