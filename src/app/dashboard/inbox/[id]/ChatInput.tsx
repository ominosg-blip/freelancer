"use client";

import { useState, useRef, useEffect } from "react";
import { sendMessage } from "../actions";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";

export default function ChatInput({ 
  convoId, 
  currentUserId,
  otherPersonFirstName
}: { 
  convoId: string;
  currentUserId: string;
  otherPersonFirstName: string;
}) {
  const [content, setContent] = useState("");
  const supabase = createClient();
  const typingTimer = useRef<NodeJS.Timeout | null>(null);
  const channelRef = useRef<any>(null);

  useEffect(() => {
    // initialize channel once for transmitting typing indicator
    channelRef.current = supabase.channel(`typing:${convoId}`, {
      config: {
        broadcast: { ack: false, self: false },
      },
    });
    channelRef.current.subscribe();

    return () => {
      if (channelRef.current) {
        supabase.removeChannel(channelRef.current);
      }
    };
  }, [convoId, supabase]);

  const handleTyping = (e: React.ChangeEvent<HTMLInputElement>) => {
    setContent(e.target.value);

    // Throttle/debounce the broadcast event
    if (!typingTimer.current && channelRef.current) {
      channelRef.current.send({
        type: "broadcast",
        event: "typing",
        payload: { userId: currentUserId },
      });
      // Throttle for 1.5 seconds
      typingTimer.current = setTimeout(() => {
        typingTimer.current = null;
      }, 1500);
    }
  };

  const handleFormAction = async (formData: FormData) => {
    setContent(""); // clear UI immediately
    await sendMessage(formData);
  };

  return (
    <form action={handleFormAction} className="flex gap-2">
      <input type="hidden" name="conversationId" value={convoId} />
      <input 
        type="text" 
        name="content"
        value={content}
        onChange={handleTyping}
        placeholder={`Message ${otherPersonFirstName}...`} 
        className="flex-1 h-12 bg-stone-50 border-stone-200 rounded-xl px-4 focus:outline-none focus:ring-2 focus:ring-teal-600 transition-shadow"
        autoComplete="off"
        required
      />
      <Button 
        type="submit" 
        className="h-12 px-6 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-medium shadow-sm transition-transform active:scale-95"
      >
        Send
      </Button>
    </form>
  );
}
