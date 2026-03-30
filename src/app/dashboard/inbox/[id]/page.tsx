import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import RealtimeMessages from "./RealtimeMessages";

export default async function ConversationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const convoId = resolvedParams.id;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // Fetch the conversation and verify participant
  const { data: convo } = await supabase
    .from("conversations")
    .select(`
      *,
      p1:participant1_id ( id, first_name, last_name ),
      p2:participant2_id ( id, first_name, last_name )
    `)
    .eq("id", convoId)
    .single();

  if (!convo || (convo.participant1_id !== user.id && convo.participant2_id !== user.id)) {
    redirect("/dashboard/inbox"); // unauthorized or not found
  }

  const otherPerson = convo.p1.id === user.id ? convo.p2 : convo.p1;

  // Fetch messages
  const { data: messages } = await supabase
    .from("messages")
    .select("*")
    .eq("conversation_id", convoId)
    .order("created_at", { ascending: true });

  return (
    <div className="p-4 md:p-8 flex flex-col pt-0 h-[calc(100vh-1rem)] overflow-hidden">
      
      {/* Header */}
      <div className="shrink-0 z-10 py-6 border-b border-stone-200 mb-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/inbox" className="text-stone-500 hover:text-stone-900 font-medium">
            &larr; Back
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-bold">
              {otherPerson.first_name.charAt(0)}
            </div>
            <div>
              <h2 className="text-lg font-bold text-stone-900">{otherPerson.first_name} {otherPerson.last_name}</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 max-w-4xl mx-auto w-full flex flex-col min-h-0">
        <div className="flex-1 bg-white border border-stone-200 rounded-2xl shadow-sm flex flex-col overflow-hidden mb-4">
          <RealtimeMessages 
            initialMessages={messages || []} 
            convoId={convoId} 
            currentUserId={user.id} 
            otherPersonFirstName={otherPerson.first_name}
          />
        </div>
      </div>
    </div>
  );
}