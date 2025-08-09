import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PersonalitySelector } from "./PersonalitySelector";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { 
  Menu, 
  Bot, 
  Search, 
  Download, 
  MoreVertical,
  FileText,
  Brain
} from "lucide-react";
import type { Message } from "@shared/schema";

interface ChatHeaderProps {
  onToggleSidebar?: () => void;
  currentConversationId?: string;
  onPersonalityChange?: (personality: string, context: string) => void;
}

export function ChatHeader({ onToggleSidebar, currentConversationId, onPersonalityChange }: ChatHeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const { data: searchResults = [] } = useQuery<Message[]>({
    queryKey: ["/api/search", { q: searchQuery }],
    enabled: searchQuery.length > 2,
  });

  const exportConversation = async () => {
    if (!currentConversationId) return;

    try {
      const response = await fetch(`/api/conversations/${currentConversationId}/messages`);
      const messages = await response.json();
      
      const conversationText = messages
        .map((msg: Message) => `${msg.role.toUpperCase()}: ${msg.content}`)
        .join('\n\n');
      
      const blob = new Blob([conversationText], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `orzion-conversation-${new Date().toISOString().split('T')[0]}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Export failed:', error);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <Button
          variant="ghost"
          size="sm"
          className="md:hidden"
          onClick={onToggleSidebar}
          data-testid="button-toggle-sidebar"
        >
          <Menu className="h-4 w-4" />
        </Button>
        
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-orzion-primary to-purple-600 rounded-lg flex items-center justify-center">
            <Bot className="h-4 w-4 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Orzion Assistant
            </h2>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-500 dark:text-gray-400">Online</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        {/* Search Dialog */}
        <Dialog open={isSearchOpen} onOpenChange={setIsSearchOpen}>
          <DialogTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              data-testid="button-search"
            >
              <Search className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Search Conversations</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search messages..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  data-testid="input-search-messages"
                />
              </div>
              
              {searchQuery.length > 2 && (
                <ScrollArea className="max-h-60">
                  <div className="space-y-2">
                    {searchResults.length === 0 ? (
                      <p className="text-sm text-gray-500 text-center py-4">
                        No messages found
                      </p>
                    ) : (
                      searchResults.map((message) => (
                        <div
                          key={message.id}
                          className="p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer"
                          data-testid={`search-result-${message.id}`}
                        >
                          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {message.content.substring(0, 100)}...
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {message.role} • {new Date(message.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </ScrollArea>
              )}
            </div>
          </DialogContent>
        </Dialog>
        
        {/* Export Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={exportConversation}
          disabled={!currentConversationId}
          data-testid="button-export"
        >
          <Download className="h-4 w-4" />
        </Button>
        
        {/* AI Personality */}
        <Dialog>
          <DialogTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              data-testid="button-ai-personality"
            >
              <Brain className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Personalidad de IA</DialogTitle>
            </DialogHeader>
            <PersonalitySelector
              onPersonalitySelect={(personality, context) => {
                onPersonalityChange?.(personality, context);
              }}
            />
          </DialogContent>
        </Dialog>
        
        {/* More Options */}
        <Button
          variant="ghost"
          size="sm"
          data-testid="button-more-options"
        >
          <MoreVertical className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
