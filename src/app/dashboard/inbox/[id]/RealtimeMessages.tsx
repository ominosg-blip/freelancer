"use client";

import { useEffect, useState, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import { sendMessage } from "../actions";
import { Button } from "@/components/ui/button";

export default function RealtimeMessages({
  initialMessages,
  convoId,
  currentUserId,
  otherPersonFirstName
}: {
  initialMessages: any[];
  convoId: string;
  currentUserId: string;
  otherPersonFirstName: string;
}) {
  const [messages, setMessages] = useState(initialMessages);
  const supabase = createClient();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isScrolledToBottomRef = useRef(true);

  const [isTyping, setIsTyping] = useState<{ [userId: string]: boolean }>({});
  const typingTimeoutRef = useRef<{ [userId: string]: NodeJS.Timeout }>({});
  
  const [content, setContent] = useState("");
  const typingTimer = useRef<NodeJS.Timeout | null>(null);
  const senderTypingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const channelRef = useRef<any>(null);

  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollContainerRef.current;
    // Consider the user "at the bottom" if they're within 150px
    isScrolledToBottomRef.current = scrollHeight - scrollTop - clientHeight < 150;
  };

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    if (scrollContainerRef.current && isScrolledToBottomRef.current) {
      scrollContainerRef.current.scrollTo({
        top: scrollContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // If the server passes new messages (e.g. after sending), we want to update the local state 
    // to ensure the sender sees it immediately even without postgres_changes if it lags.
    if (initialMessages.length > messages.length) {
       setMessages(initialMessages);
    }
  }, [initialMessages]);

  useEffect(() => {
    const channel = supabase.channel(`room:${convoId}`, {
      config: {
        broadcast: { ack: false, self: false },
      },
    });

    channelRef.current = channel;

    channel
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `conversation_id=eq.${convoId}`,
        },
        (payload) => {
          setMessages((prev) => {
            // Prevent duplicates if already added via initialMessages sync
            if (prev.some(m => m.id === payload.new.id)) return prev;
            return [...prev, payload.new];
          });

          if (payload.new.sender_id !== currentUserId) {
            setIsTyping((prev) => ({ ...prev, [payload.new.sender_id]: false }));
            if (typingTimeoutRef.current[payload.new.sender_id]) {
              clearTimeout(typingTimeoutRef.current[payload.new.sender_id]);
            }
          }
        }
      )
      .on(
        "broadcast",
        { event: "typing" },
        (payload) => {
          if (payload.payload.userId !== currentUserId) {
            const userId = payload.payload.userId;
            const isTypingNow = payload.payload.isTyping !== false; // default to true for backward compat
            
            if (!isTypingNow) {
              setIsTyping((prev) => ({ ...prev, [userId]: false }));
              if (typingTimeoutRef.current[userId]) {
                clearTimeout(typingTimeoutRef.current[userId]);
              }
            } else {
              setIsTyping((prev) => ({ ...prev, [userId]: true }));

              if (typingTimeoutRef.current[userId]) {
                clearTimeout(typingTimeoutRef.current[userId]);
              }

              typingTimeoutRef.current[userId] = setTimeout(() => {
                setIsTyping((prev) => ({ ...prev, [userId]: false }));
              }, 2500);
            }
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [convoId, currentUserId]);

  const handleTyping = (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;
    setContent(text);

    if (channelRef.current && channelRef.current.state === 'joined') {
      if (text.length === 0) {
        channelRef.current.send({
          type: "broadcast",
          event: "typing",
          payload: { userId: currentUserId, isTyping: false },
        }).catch(() => {});
        
        if (typingTimer.current) {
          clearTimeout(typingTimer.current);
          typingTimer.current = null;
        }
        if (senderTypingTimeoutRef.current) {
          clearTimeout(senderTypingTimeoutRef.current);
          senderTypingTimeoutRef.current = null;
        }
      } else {
        if (!typingTimer.current) {
          channelRef.current.send({
            type: "broadcast",
            event: "typing",
            payload: { userId: currentUserId, isTyping: true },
          }).catch(() => {});
          
          typingTimer.current = setTimeout(() => {
            typingTimer.current = null;
          }, 1500);
        }

        // Restart explicit local stop timer on every keystroke
        if (senderTypingTimeoutRef.current) {
          clearTimeout(senderTypingTimeoutRef.current);
        }
        senderTypingTimeoutRef.current = setTimeout(() => {
          if (channelRef.current && channelRef.current.state === 'joined') {
            channelRef.current.send({
              type: "broadcast",
              event: "typing",
              payload: { userId: currentUserId, isTyping: false },
            }).catch(() => {});
          }
        }, 3000); // 3 seconds of idle time forcibly stops typing animation
      }
    }
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const currentContent = formData.get("content") as string;
    if (!currentContent.trim()) return;
    
    setContent(""); // clear UI immediately
    
    if (channelRef.current && channelRef.current.state === 'joined') {
      channelRef.current.send({
        type: "broadcast",
        event: "typing",
        payload: { userId: currentUserId, isTyping: false },
      }).catch(() => {});
    }

    // Also clear pending idle broadcast
    if (senderTypingTimeoutRef.current) {
      clearTimeout(senderTypingTimeoutRef.current);
      senderTypingTimeoutRef.current = null;
    }

    // Add optimistic message locally
    const newMsgId = crypto.randomUUID();
    const optimisticMsg = {
      id: newMsgId,
      conversation_id: convoId,
      sender_id: currentUserId,
      content: currentContent.trim(),
      created_at: new Date().toISOString()
    };
    
    // Explicitly force scroll down when sending a message
    isScrolledToBottomRef.current = true;
    setMessages(prev => [...prev, optimisticMsg]);
    
    // Append the ID so the DB uses the same one (avoids duplicate glitches via server broadcast)
    formData.append("messageId", newMsgId);
    
    try {
      await sendMessage(formData);
    } catch (err) {
      console.error(err);
      // Depending on requirement, we could remove the optimistic message on failure
    }
  };

  return (
    <>
      <div 
        ref={scrollContainerRef} 
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto p-6 space-y-4"
      >
        {!messages || messages.length === 0 ? (
          <div className="h-full flex flex-col pt-10 px-8">
            <div className="flex-1 flex items-center justify-center text-stone-500">
              No messages yet. Say hello!
            </div>
            
            {Object.values(isTyping).some(Boolean) && (
              <div className="flex justify-start opacity-100 mb-4 animate-in fade-in zoom-in-95 duration-300">
                 <div className="px-4 py-3 rounded-[20px] bg-stone-100 text-stone-600 rounded-tl-none flex items-center gap-1 shadow-sm h-[42px] w-[64px] justify-center">
                   <span className="w-[6px] h-[6px] bg-stone-400 rounded-full animate-typing" style={{ animationDelay: '0ms' }} />
                   <span className="w-[6px] h-[6px] bg-stone-400 rounded-full animate-typing" style={{ animationDelay: '150ms' }} />
                   <span className="w-[6px] h-[6px] bg-stone-400 rounded-full animate-typing" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
          </div>
        ) : (
          <>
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
            
            {/* Dynamic Typing Indicator Container */}
            {Object.values(isTyping).some(Boolean) && (
              <div className="flex justify-start opacity-100 animate-in fade-in zoom-in-95 duration-300 transition-all">
                <div className="px-4 py-3 rounded-[20px] bg-stone-100 text-stone-600 rounded-tl-none flex items-center gap-1 shadow-sm h-[42px] w-[64px] justify-center">
                  <span className="w-[6px] h-[6px] bg-stone-400 rounded-full animate-typing" style={{ animationDelay: '0ms' }} />
                  <span className="w-[6px] h-[6px] bg-stone-400 rounded-full animate-typing" style={{ animationDelay: '150ms' }} />
                  <span className="w-[6px] h-[6px] bg-stone-400 rounded-full animate-typing" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <div className="bg-white p-4 border-t border-stone-200">
        <form onSubmit={handleFormSubmit} className="flex gap-2">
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
      </div>
    </>
  );
}
