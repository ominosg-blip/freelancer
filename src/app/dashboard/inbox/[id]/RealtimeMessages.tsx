"use client";

import { useEffect, useState, useRef } from "react";
import { createClient } from "@/lib/supabase/client";

export default function RealtimeMessages({
  initialMessages,
  convoId,
  currentUserId
}: {
  initialMessages: any[];
  convoId: string;
  currentUserId: string;
}) {
  const [messages, setMessages] = useState(initialMessages);
  const supabase = createClient();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Listen for new messages inserted into this conversation
    const channel = supabase
      .channel("realtime-messages")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `conversation_id=eq.${convoId}`,
        },
        (payload) => {
          // Add the new message to state
          setMessages((prev) => [...prev, payload.new]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [convoId, supabase]);

  if (!messages || messages.length === 0) {
    return (
      <div className="h-full flex items-center justify-center text-stone-500">
        No messages yet. Say hello!
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {messages.map((msg) => {
        const isMine = msg.sender_id === currentUserId;
        return (
          <div key={msg.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[70%] rounded-2xl px-5 py-3 ${
              isMine 
                ? 'bg-teal-600 text-white rounded-tr-none' 
                : 'bg-stone-100 text-stone-900 rounded-tl-none'
            }`}>
              {msg.content}
            </div>
          </div>
        );
      })}
      <div ref={messagesEndRef} />
    </div>
  );
}
