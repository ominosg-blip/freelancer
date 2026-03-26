import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import ReviewDialog from "./ReviewDialog";
import { startConversation } from "@/app/dashboard/inbox/actions";
import { Button } from "@/components/ui/button";

export default async function OrdersPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/login");
  }

  // Fetch orders where the user is EITHER the buyer OR the seller
  // And join with the services table to get the gig title
  // Also join reviews so we know if a buyer already left one
  const { data: orders } = await supabase
    .from("orders")
    .select(`
      *,
      services ( title ),
      buyer:buyer_id ( first_name, last_name ),
      seller:seller_id ( first_name, last_name ),
      reviews ( id )
    `)
    .or(`buyer_id.eq.${user.id},seller_id.eq.${user.id}`)
    .order("created_at", { ascending: false });

  return (
    <div className="p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-6">
        <h1 className="text-4xl font-display font-bold text-stone-900 mb-8">Your Orders</h1>

        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
          {(!orders || orders.length === 0) ? (
            <div className="p-10 text-center text-stone-500">
              No orders found. Start buying or selling services!
            </div>
          ) : (
            <div className="divide-y divide-stone-200">
              {orders.map((order) => {
                const isSeller = order.seller_id === user.id;
                const roleText = isSeller ? "Selling to" : "Bought from";
                const otherPerson = isSeller ? order.buyer : order.seller;
                
                const hasReview = Array.isArray(order.reviews)
                  ? order.reviews.length > 0
                  : !!order.reviews;

                return (
                  <div key={order.id} className="p-6 hover:bg-stone-50 transition-colors flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <Link href={`/explore/${order.service_id}`} className="hover:text-teal-600 transition-colors">
                        <h3 className="text-lg font-bold text-stone-900 line-clamp-1">
                          {order.services?.title || "Unknown Service"}
                        </h3>
                      </Link>
                      <div className="flex items-center gap-3 mt-2">
                        <p className="text-stone-500 text-sm">
                          {roleText}: <Link href={`/profile/${isSeller ? order.buyer_id : order.seller_id}`} className="font-bold hover:text-teal-600 hover:underline">{otherPerson?.first_name} {otherPerson?.last_name}</Link>
                        </p>
                        <form action={async () => {
                          "use server";
                          await startConversation(isSeller ? order.buyer_id : order.seller_id);
                        }}>
                          <Button type="submit" variant="outline" size="sm" className="h-7 text-xs rounded-full border-stone-200">
                            Message {isSeller ? "Buyer" : "Seller"}
                          </Button>
                        </form>
                      </div>
                    </div>

                    <div className="flex flex-col md:items-end gap-3 mt-4 md:mt-0 w-full md:w-auto">
                      <div className="flex items-center justify-between md:justify-end w-full gap-4">
                        <div className="text-xl font-display font-bold text-stone-900">
                          ${order.price}
                        </div>
                        <span className={`inline-flex items-center justify-center text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full ${
                          order.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                          order.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                          order.status === 'delivered' ? 'bg-purple-100 text-purple-700' :
                          order.status === 'completed' ? 'bg-teal-100 text-teal-700' :
                          'bg-stone-100 text-stone-700'
                        }`}>
                          {order.status.replace('_', ' ')}
                        </span>
                      </div>
                      
                      <div className="flex gap-2 justify-end mt-2 md:mt-0 w-full flex-wrap">
                        <Link href={`/dashboard/orders/${order.id}`} className="flex-1 md:flex-none">
                          <Button className="w-full bg-stone-900 hover:bg-stone-800 text-white rounded-xl shadow-sm">
                            View Workroom
                          </Button>
                        </Link>
                        
                        {!isSeller && order.status === 'completed' && !hasReview && (
                          <ReviewDialog
                            orderId={order.id}
                            serviceId={order.service_id}
                            sellerId={order.seller_id}
                          />
                        )}

                        {!isSeller && order.status === 'completed' && hasReview && (
                          <div className="self-center ml-2 border border-stone-200 bg-stone-50 px-3 py-1.5 rounded-full text-xs text-stone-600 font-medium">
                            Reviewed
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
