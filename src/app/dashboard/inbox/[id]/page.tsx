import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { sendMessage } from "../actions";
import { Button } from "@/components/ui/button";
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
    <div className="p-10 flex flex-col pt-0">
      
      {/* Header */}
      <div className="sticky top-0 z-10 bg-stone-50 py-6 border-b border-stone-200 mb-6 flex items-center justify-between">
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
      <div className="flex-1 max-w-4xl mx-auto w-full flex flex-col">
        <div className="flex-1 bg-white rounded-t-2xl border-x border-t border-stone-200 p-6 overflow-y-auto min-h-[50vh] shadow-sm">
          <RealtimeMessages 
            initialMessages={messages || []} 
            convoId={convoId} 
            currentUserId={user.id} 
          />
        </div>

        {/* Message Input Form */}
        <div className="bg-white p-4 border border-stone-200 rounded-b-2xl shadow-sm">
          <form action={sendMessage} className="flex gap-2">
            <input type="hidden" name="conversationId" value={convoId} />
            <input 
              type="text" 
              name="content"
              placeholder={`Message ${otherPerson.first_name}...`} 
              className="flex-1 h-12 bg-stone-50 border-stone-200 rounded-xl px-4 focus:outline-none focus:ring-2 focus:ring-teal-600"
              autoComplete="off"
              required
            />
            <Button type="submit" className="h-12 px-6 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-medium">
              Send
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}