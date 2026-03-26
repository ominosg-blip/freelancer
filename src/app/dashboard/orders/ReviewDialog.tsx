"use client";

import { useState } from "react";
import { createReview } from "./actions";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

export default function ReviewDialog({ 
  orderId, 
  serviceId, 
  sellerId 
}: { 
  orderId: string; 
  serviceId: string; 
  sellerId: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) {
    return (
      <Button 
        onClick={() => setIsOpen(true)}
        className="mt-2 bg-stone-900 text-white hover:bg-stone-800 rounded-full"
      >
        Leave a Review
      </Button>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await createReview(orderId, serviceId, sellerId, rating, comment);
      setIsOpen(false);
    } catch (e) {
      console.error(e);
      alert("Failed to submit review");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mt-4 p-4 border border-stone-200 rounded-xl bg-white">
      <h4 className="font-bold text-stone-900 mb-2">Rate your experience</h4>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              className={`p-1 transition-colors ${rating >= star ? 'text-amber-500' : 'text-stone-300'}`}
            >
              <Star className="w-6 h-6 fill-current" />
            </button>
          ))}
        </div>
        <textarea
          required
          placeholder="What was it like working with them?"
          className="w-full p-3 rounded-lg border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900 min-h-[80px]"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <div className="flex gap-2 justify-end">
          <Button 
            type="button" 
            variant="outline" 
            className="rounded-full"
            onClick={() => setIsOpen(false)}
          >
            Cancel
          </Button>
          <Button 
            type="submit" 
            disabled={isSubmitting}
            className="rounded-full bg-stone-900 text-white hover:bg-stone-800"
          >
            {isSubmitting ? "Submitting..." : "Submit Review"}
          </Button>
        </div>
      </form>
    </div>
  );
}
