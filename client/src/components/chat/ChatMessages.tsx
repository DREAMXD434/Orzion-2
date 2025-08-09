import { useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Message } from "./Message";
import { TypingIndicator } from "./TypingIndicator";
import { WelcomeScreen } from "./WelcomeScreen";
import { Bot } from "lucide-react";
import type { Message as MessageType } from "@shared/schema";

interface ChatMessagesProps {
  conversationId: string | null;
  isTyping?: boolean;
  onStartChat?: () => void;
  onQuickStart?: (prompt: string) => void;
}

export function ChatMessages({ conversationId, isTyping, onStartChat, onQuickStart }: ChatMessagesProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const { data: messages = [], isLoading } = useQuery<MessageType[]>({
    queryKey: ["/api/conversations", conversationId, "messages"],
    enabled: !!conversationId,
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  if (!conversationId) {
    return (
      <WelcomeScreen 
        onStartChat={onStartChat || (() => {})}
        onQuickStart={onQuickStart || (() => {})}
      />
    );
  }

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="space-y-4 w-full max-w-3xl px-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex animate-pulse">
              <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full mr-3"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <ScrollArea className="flex-1" ref={scrollRef}>
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {messages.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gradient-to-br from-orzion-primary to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Bot className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Start a conversation
            </h3>
            <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
              Ask me anything! I can help with coding, analysis, writing, or just have a conversation.
            </p>
          </div>
        ) : (
          messages.map((message, index) => (
            <Message 
              key={message.id} 
              message={message} 
              isLast={index === messages.length - 1}
            />
          ))
        )}
        
        {isTyping && <TypingIndicator />}
      </div>
    </ScrollArea>
  );
}
