import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { startConversation } from "@/app/dashboard/inbox/actions";
import OrderActions from "./OrderActions";
import ReviewForm from "./ReviewForm";

export default async function OrderWorkroomPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const orderId = resolvedParams.id;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/login");
  }

  // Fetch the order, ensuring the user is part of it
  const { data: order } = await supabase
    .from("orders")
    .select(`
      *,
      services ( title, image_url, description ),
      buyer:buyer_id ( id, first_name, last_name, university_email ),
      seller:seller_id ( id, first_name, last_name, university_email )
    `)
    .eq("id", orderId)
    .single();

  if (!order || (order.buyer_id !== user.id && order.seller_id !== user.id)) {
    return redirect("/dashboard/orders");
  }

  const { data: review } = await supabase
    .from("reviews")
    .select("id")
    .eq("order_id", orderId)
    .single();

  const hasReviewed = !!review;

  const isSeller = order.seller_id === user.id;
  const isBuyer = order.buyer_id === user.id;
  const otherPerson = isSeller ? order.buyer : order.seller;
  const roleText = isSeller ? "Buyer" : "Seller";

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'in_progress': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'delivered': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'completed': return 'bg-teal-100 text-teal-800 border-teal-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-stone-100 text-stone-800 border-stone-200';
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto font-sans animate-fade-in">
      <Link href="/dashboard/orders" className="text-sm font-medium text-stone-500 hover:text-stone-900 flex items-center mb-6 transition-colors">
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
        Back to Orders
      </Link>

      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Main Workroom Panel */}
        <div className="flex-1 space-y-6">
          <div className="bg-white rounded-3xl p-8 border border-stone-200 shadow-sm">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-3xl font-display font-bold text-stone-900 mb-2">Order #{order.id.split('-')[0]}</h1>
                <p className="text-stone-500">{order.services?.title}</p>
              </div>
              <span className={`px-4 py-2 rounded-full border font-bold text-xs uppercase tracking-wider ${getStatusColor(order.status)}`}>
                {order.status.replace('_', ' ')}
              </span>
            </div>

            <div className="w-full bg-stone-100 h-px mb-8" />

            <div className="space-y-8">
              <h2 className="text-xl font-bold text-stone-900">Order Interface</h2>
              
              <OrderActions
                orderId={order.id}
                status={order.status}
                isSeller={isSeller}
                isBuyer={isBuyer}
              />

              {order.status === "completed" && isBuyer && (
                <ReviewForm
                  orderId={order.id}
                  serviceId={order.service_id}
                  sellerId={order.seller_id}
                  hasReviewed={hasReviewed}
                />
              )}
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="w-full md:w-80 space-y-6">
          {/* Details Card */}
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm">
            <h3 className="font-bold text-stone-900 mb-4 text-lg">Order Details</h3>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-stone-500">Price</span>
                <span className="font-bold text-stone-900">${order.price}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Date Placed</span>
                <span className="font-medium text-stone-900">{new Date(order.created_at).toLocaleDateString()}</span>
              </div>
              <div className="mt-4 pt-4 border-t border-stone-100">
                <p className="text-stone-500 mb-2">{roleText}</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
                    {otherPerson?.first_name?.charAt(0) || "U"}
                  </div>
                  <div>
                    <p className="font-bold text-stone-900">{otherPerson?.first_name} {otherPerson?.last_name}</p>
                    <p className="text-xs text-stone-500">{otherPerson?.university_email}</p>
                  </div>
                </div>
              </div>
              
              <form action={async () => {
                "use server";
                await startConversation(otherPerson.id);
              }} className="mt-4 block w-full">
                <Button type="submit" variant="outline" className="w-full rounded-xl border-stone-300">
                  Message {roleText}
                </Button>
              </form>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
// ts-force-cache-clear
