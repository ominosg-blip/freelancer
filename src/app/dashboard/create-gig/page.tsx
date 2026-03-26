import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createGig } from "./actions";
import Link from "next/link";

export default function CreateGigPage() {
  return (
    <div className="p-6 md:p-10 font-sans">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-display font-bold text-stone-900 mb-2">Post a New Service</h1>
          <p className="text-stone-500 text-lg">Offer your skills to other students on campus.</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200">
          <form action={createGig} className="space-y-6">
            
            <div className="space-y-2">
              <Label htmlFor="title" className="text-stone-700 font-bold text-base">Service Title</Label>
              <p className="text-sm text-stone-500 mb-2">Keep it short and descriptive. E.g., "I will proofread your history essay"</p>
              <Input id="title" name="title" placeholder="I will..." className="h-12 bg-stone-50 border-stone-200 text-lg" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category" className="text-stone-700 font-bold text-base">Category</Label>
              <select 
                id="category" 
                name="category" 
                defaultValue=""
                className="flex h-12 w-full rounded-md border border-stone-200 bg-stone-50 px-3 py-2 text-base ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-stone-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                required
              >
                <option value="" disabled>Select a category</option>
                <option value="Writing & Translation">Writing & Translation</option>
                <option value="Programming & Tech">Programming & Tech</option>
                <option value="Graphics & Design">Graphics & Design</option>
                <option value="Tutoring">Tutoring</option>
                <option value="Video & Animation">Video & Animation</option>
              </select>
            </div>

            <div className="space-y-2 pt-4 border-t border-stone-100">
              <Label htmlFor="description" className="text-stone-700 font-bold text-base">Description</Label>
              <p className="text-sm text-stone-500 mb-2">Describe exactly what the buyer will receive.</p>
              <Textarea 
                id="description" 
                name="description" 
                placeholder="I offer professional proofreading services for..." 
                className="min-h-[150px] bg-stone-50 border-stone-200 text-base" 
                required 
              />
            </div>

            <div className="space-y-2 pt-4 border-t border-stone-100">
              <Label htmlFor="image" className="text-stone-700 font-bold text-base">Cover Image (Optional)</Label>
              <p className="text-sm text-stone-500 mb-2">Upload a picture to make your gig stand out.</p>
              <Input id="image" name="image" type="file" accept="image/*" className="h-12 bg-white border-stone-200 file:bg-stone-100 file:border-0 file:h-full file:px-4 file:mr-4 file:text-stone-700 cursor-pointer" />
            </div>

            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-stone-100">
              <div className="space-y-2">
                <Label htmlFor="price" className="text-stone-700 font-bold text-base">Price ($)</Label>
                <Input id="price" name="price" type="number" min="5" step="1" placeholder="20" className="h-12 bg-stone-50 border-stone-200 text-lg" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="deliveryDays" className="text-stone-700 font-bold text-base">Delivery Time (Days)</Label>
                <Input id="deliveryDays" name="deliveryDays" type="number" min="1" max="30" placeholder="3" className="h-12 bg-stone-50 border-stone-200 text-lg" required />
              </div>
            </div>

            <div className="pt-6 flex gap-4">
              <Link href="/dashboard" className="flex-1">
                <Button type="button" variant="outline" className="w-full h-14 border-stone-200 text-stone-700 font-bold text-lg rounded-xl transition-all hover:bg-stone-50">
                  Cancel
                </Button>
              </Link>
              <Button type="submit" className="flex-[2] h-14 bg-stone-900 hover:bg-stone-800 text-white font-bold text-lg rounded-xl transition-all shadow-md hover:shadow-lg">
                Publish Service
              </Button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}