import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function InboxPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // Fetch all conversations where user is a participant
  const { data: conversations } = await supabase
    .from("conversations")
    .select(`
      id,
      updated_at,
      p1:participant1_id ( id, first_name, last_name ),
      p2:participant2_id ( id, first_name, last_name )
    `)
    .or(`participant1_id.eq.${user.id},participant2_id.eq.${user.id}`)
    .order("updated_at", { ascending: false });

  return (
    <div className="p-6 md:p-10 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">

        <h1 className="text-4xl font-display font-bold text-stone-900 mb-8">Your Messages</h1>

        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden min-h-[400px]">
          {!conversations || conversations.length === 0 ? (
            <div className="p-10 text-center text-stone-500 h-full flex items-center justify-center">
              You have no active conversations yet.
            </div>
          ) : (
            <div className="divide-y divide-stone-200">
              {conversations.map((convo: any) => {
                // Determine who the *other* person is
                const otherPerson = convo.p1.id === user.id ? convo.p2 : convo.p1;
                
                // Format relative time (simplistic approach for UI)
                const date = new Date(convo.updated_at).toLocaleDateString();

                return (
                  <Link 
                    key={convo.id} 
                    href={`/dashboard/inbox/${convo.id}`}
                    className="flex items-center p-6 hover:bg-stone-50 transition-colors cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-lg font-bold text-teal-700 mr-4">
                      {otherPerson.first_name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-stone-900">
                        {otherPerson.first_name} {otherPerson.last_name}
                      </h3>
                      <p className="text-stone-500 text-sm">Click to view conversation</p>
                    </div>
                    <div className="text-stone-400 text-sm">
                      {date}
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}