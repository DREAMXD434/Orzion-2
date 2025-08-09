import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ChatSidebar } from "@/components/chat/ChatSidebar";
import { ChatHeader } from "@/components/chat/ChatHeader";
import { ChatMessages } from "@/components/chat/ChatMessages";
import { MessageInput } from "@/components/chat/MessageInput";
import { useIsMobile } from "@/hooks/use-mobile";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { cn } from "@/lib/utils";

export default function Chat() {
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [currentPersonality, setCurrentPersonality] = useState<string>("general-assistant");
  const [personalityContext, setPersonalityContext] = useState<string>("");
  const isMobile = useIsMobile();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createConversationMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/conversations", {
        title: "New Conversation",
      });
      return response.json();
    },
    onSuccess: (conversation) => {
      setCurrentConversationId(conversation.id);
      queryClient.invalidateQueries({ queryKey: ["/api/conversations"] });
      if (isMobile) {
        setSidebarOpen(false);
      }
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to create new conversation",
        variant: "destructive",
      });
    },
  });

  const handleNewChat = () => {
    createConversationMutation.mutate();
  };

  const handleSelectConversation = (id: string) => {
    setCurrentConversationId(id);
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  const handleSendMessage = () => {
    setIsTyping(true);
    // Typing indicator will be handled by the streaming response
    setTimeout(() => setIsTyping(false), 1000);
  };

  const handleQuickStart = async (prompt: string) => {
    if (!currentConversationId) {
      await createConversationMutation.mutateAsync();
    }
    // The message will be sent through the MessageInput component
    // We just need to set the initial prompt
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handlePersonalityChange = (personality: string, context: string) => {
    setCurrentPersonality(personality);
    setPersonalityContext(context);
    toast({
      title: "Personalidad actualizada",
      description: `Orzion ahora está usando la personalidad: ${personality}`,
    });
  };

  // Close sidebar on mobile when clicking outside
  useEffect(() => {
    if (isMobile && sidebarOpen) {
      const handleClickOutside = () => setSidebarOpen(false);
      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    }
  }, [isMobile, sidebarOpen]);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar - Mobile Optimized */}
      <div className={cn(
        "transition-all duration-300 ease-in-out",
        isMobile ? "fixed inset-y-0 left-0 z-50" : "relative",
        isMobile ? (sidebarOpen ? "w-80" : "w-0") : "w-80 lg:w-96",
        isMobile && !sidebarOpen && "overflow-hidden"
      )}>
        <ChatSidebar
          currentConversationId={currentConversationId || undefined}
          onSelectConversation={handleSelectConversation}
          onNewChat={handleNewChat}
          className="h-full bg-card border-r border-border"
        />
      </div>

      {/* Mobile Overlay */}
      {isMobile && sidebarOpen && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Chat Area - Mobile Optimized */}
      <div className="flex-1 flex flex-col bg-background min-w-0 safe-area">
        <ChatHeader
          onToggleSidebar={toggleSidebar}
          currentConversationId={currentConversationId || undefined}
          onPersonalityChange={handlePersonalityChange}
        />
        
        <ChatMessages
          conversationId={currentConversationId}
          isTyping={isTyping}
          onStartChat={handleNewChat}
          onQuickStart={handleQuickStart}
        />
        
        <MessageInput
          conversationId={currentConversationId}
          onSendMessage={handleSendMessage}
          disabled={createConversationMutation.isPending}
          personalityContext={personalityContext}
        />
      </div>
    </div>
  );
}
