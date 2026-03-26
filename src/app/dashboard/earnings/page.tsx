import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Wallet,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

export default async function EarningsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/login");
  }

  // Fetch all orders where the user is the seller
  const { data: orders } = await supabase
    .from("orders")
    .select(`
      id,
      price,
      status,
      created_at,
      services ( title ),
      buyer:buyer_id ( first_name, last_name )
    `)
    .eq("seller_id", user.id)
    .order("created_at", { ascending: false });

  // Calculate financial metrics
  const stats = (orders || []).reduce(
    (acc, order) => {
      const price = Number(order.price) || 0;
      
      if (order.status === "completed") {
        acc.netIncome += price;
      } else if (order.status === "delivered") {
        acc.pendingClearance += price;
      } else if (order.status === "in_progress" || order.status === "pending") {
        acc.activeOrders += price;
      } else if (order.status === "cancelled") {
        acc.cancelled += price;
      }
      
      return acc;
    },
    { netIncome: 0, pendingClearance: 0, activeOrders: 0, cancelled: 0 }
  );

  return (
    <div className="p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-display font-bold text-stone-900">Earnings</h1>
            <p className="text-stone-500 text-lg mt-1">Track your freelance income and financial history.</p>
          </div>
          <Button className="w-full md:w-auto bg-stone-900 hover:bg-stone-800 text-white font-medium rounded-xl px-6 shadow-sm flex items-center justify-center gap-2 h-12">
            <Wallet className="w-5 h-5" />
            Withdraw Funds
          </Button>
        </div>

        {/* Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-600">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-stone-600">Net Income</h3>
            </div>
            <p className="text-4xl font-display font-bold text-stone-900 mb-1">${stats.netIncome.toFixed(2)}</p>
            <p className="text-sm text-stone-500">Available for withdrawal</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-stone-600">Pending Clearance</h3>
            </div>
            <p className="text-4xl font-display font-bold text-stone-900 mb-1">${stats.pendingClearance.toFixed(2)}</p>
            <p className="text-sm text-stone-500">Awaiting buyer approval</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-stone-600">Active Orders</h3>
            </div>
            <p className="text-4xl font-display font-bold text-stone-900 mb-1">${stats.activeOrders.toFixed(2)}</p>
            <p className="text-sm text-stone-500">Currently in progress</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                <AlertCircle className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-stone-600">Cancelled</h3>
            </div>
            <p className="text-4xl font-display font-bold text-stone-900 mb-1">${stats.cancelled.toFixed(2)}</p>
            <p className="text-sm text-stone-500">Refunded to buyers</p>
          </div>
        </div>

        {/* Transaction History */}
        <div className="bg-white rounded-3xl shadow-sm border border-stone-200 overflow-hidden">
          <div className="p-6 border-b border-stone-200">
            <h2 className="text-xl font-bold text-stone-900">Transaction History</h2>
          </div>
          
          {!orders || orders.length === 0 ? (
            <div className="p-12 text-center text-stone-500">
              <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wallet className="w-8 h-8 text-stone-400" />
              </div>
              <p className="text-lg">You don't have any transactions yet.</p>
              <Link href="/dashboard/create-gig" className="text-teal-600 font-bold hover:underline mt-2 inline-block">
                Create a gig to start earning
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-stone-50 text-stone-500 font-bold uppercase tracking-wider text-xs">
                  <tr>
                    <th className="p-6">Date</th>
                    <th className="p-6">Service</th>
                    <th className="p-6">Buyer</th>
                    <th className="p-6">Status</th>
                    <th className="p-6 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {orders.map((orderData) => {
                    const order = orderData as any;
                    return (
                    <tr key={order.id} className="hover:bg-stone-50 transition-colors">
                      <td className="p-6 text-stone-500">
                        {new Date(order.created_at).toLocaleDateString(undefined, { 
                          year: 'numeric', 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </td>
                      <td className="p-6 font-medium text-stone-900 max-w-[200px] truncate">
                        {order.services?.title || "Unknown Service"}
                      </td>
                      <td className="p-6 text-stone-600">
                        {order.buyer?.first_name} {order.buyer?.last_name}
                      </td>
                      <td className="p-6">
                        <span className={`inline-flex items-center justify-center text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                          order.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                          order.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                          order.status === 'delivered' ? 'bg-purple-100 text-purple-700' :
                          order.status === 'completed' ? 'bg-teal-100 text-teal-700' :
                          'bg-stone-100 text-stone-700'
                        }`}>
                          {order.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td className={`p-6 text-right font-display font-bold text-base ${
                        order.status === 'completed' ? 'text-teal-600' : 
                        order.status === 'cancelled' ? 'text-stone-400 line-through' :
                        'text-stone-900'
                      }`}>
                        ${order.price}
                      </td>
                    </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}