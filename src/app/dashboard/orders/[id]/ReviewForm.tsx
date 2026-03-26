"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { createReview } from "../actions";
import { useRouter } from "next/navigation";

export default function ReviewForm({
  orderId,
  serviceId,
  sellerId,
  hasReviewed
}: {
  orderId: string;
  serviceId: string;
  sellerId: string;
  hasReviewed: boolean;
}) {
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  if (hasReviewed) {
    return (
      <div className="bg-teal-50 border border-teal-200 text-teal-800 p-6 rounded-2xl w-full">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-2xl">✨</span>
          <h3 className="font-bold text-lg">Review Submitted!</h3>
        </div>
        <p className="text-teal-700">Thank you for leaving a review. Your feedback helps the community.</p>
      </div>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (rating === 0) {
      alert("Please select a rating.");
      return;
    }
    if (!comment.trim()) {
      alert("Please write a comment.");
      return;
    }
    
    setIsSubmitting(true);
    try {
      await createReview(orderId, serviceId, sellerId, rating, comment);
      router.refresh(); // refresh server state to show hasReviewed form
    } catch (error: any) {
      alert(error.message || "Failed to submit review.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl border border-stone-200 shadow-sm mt-8">
      <h3 className="text-xl font-bold text-stone-900 mb-2">Leave a Review</h3>
      <p className="text-stone-500 mb-6">How was your experience working with this seller?</p>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-3">Rating</label>
          <div className="flex items-center gap-2 cursor-pointer">
            {[1, 2, 3, 4, 5].map((star) => (
              <svg 
                key={star}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(star)}
                className={`w-8 h-8 transition-colors ${
                  (hoverRating || rating) >= star 
                    ? "text-yellow-400 fill-yellow-400" 
                    : "text-stone-300 fill-stone-100"
                }`}
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 24 24" 
                stroke="currentColor" 
                strokeWidth="2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.518 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.974 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.921-.755 1.688-1.538 1.118l-3.974-2.888a1 1 0 00-1.176 0l-3.974 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.974-2.888c-.783-.57-.38-1.81.588-1.81h4.915a1 1 0 00.95-.69l1.518-4.674z" />
              </svg>
            ))}
          </div>
        </div>
        
        <div>
          <label htmlFor="comment" className="block text-sm font-semibold text-stone-700 mb-3">Comment</label>
          <textarea 
            id="comment"
            rows={4}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all disabled:opacity-50 resize-y min-h-[100px]"
            placeholder="Describe your experience receiving this service..."
            disabled={isSubmitting}
            required
          />
        </div>
        
        <Button 
          type="submit" 
          disabled={isSubmitting || rating === 0 || !comment.trim()} 
          className="bg-stone-900 hover:bg-stone-800 text-white font-medium px-8 py-3 rounded-xl shadow-md w-full md:w-auto mt-2"
        >
          {isSubmitting ? "Submitting..." : "Submit Review"}
        </Button>
      </form>
    </div>
  );
}