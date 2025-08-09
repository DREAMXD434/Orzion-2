import { useState, useRef, useCallback } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { 
  Send, 
  Paperclip, 
  Mic, 
  Code, 
  BarChart, 
  Lightbulb,
  X,
  FileText
} from "lucide-react";
import { cn } from "@/lib/utils";
import { apiRequest } from "@/lib/queryClient";

interface MessageInputProps {
  conversationId: string | null;
  onSendMessage?: () => void;
  disabled?: boolean;
  personalityContext?: string;
}

interface StreamResponse {
  id: string;
  content: string;
  done: boolean;
  messageId?: string;
  userMessageId?: string;
  error?: boolean;
}

export function MessageInput({ conversationId, onSendMessage, disabled, personalityContext }: MessageInputProps) {
  const [message, setMessage] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const sendMessageMutation = useMutation({
    mutationFn: async (content: string) => {
      if (!conversationId) throw new Error("No conversation selected");
      
      setIsStreaming(true);
      
      // Use streaming endpoint
      const response = await fetch(`/api/conversations/${conversationId}/messages/stream`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          content, 
          role: "user",
          personalityContext 
        }),
      });

      if (!response.ok) throw new Error("Failed to send message");

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No response stream");

      let aiContent = "";
      
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = new TextDecoder().decode(value);
        const lines = chunk.split('\n');
        
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data: StreamResponse = JSON.parse(line.slice(6));
              
              if (data.error) {
                throw new Error("AI response error");
              }
              
              if (!data.done) {
                aiContent += data.content;
                // Update UI with streaming content here if needed
              } else {
                // Streaming complete
                setIsStreaming(false);
                queryClient.invalidateQueries({ 
                  queryKey: ["/api/conversations", conversationId, "messages"] 
                });
                return data;
              }
            } catch (parseError) {
              console.error("Failed to parse stream data:", parseError);
            }
          }
        }
      }
    },
    onError: (error) => {
      setIsStreaming(false);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to send message",
        variant: "destructive",
      });
    },
  });

  const uploadFileMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("analyze", "true");
      
      const response = await fetch("/api/files", {
        method: "POST",
        body: formData,
      });
      
      if (!response.ok) throw new Error("Failed to upload file");
      return response.json();
    },
    onSuccess: (data) => {
      if (data.analysis) {
        setMessage(prev => prev + `\n\nFile Analysis (${data.file.filename}):\n${data.analysis}`);
      }
      toast({
        title: "File uploaded",
        description: `${data.file.filename} has been analyzed`,
      });
    },
    onError: (error) => {
      toast({
        title: "Upload failed",
        description: error instanceof Error ? error.message : "Failed to upload file",
        variant: "destructive",
      });
    },
  });

  const handleSend = useCallback(async () => {
    if (!message.trim() || !conversationId || isStreaming) return;

    const messageToSend = message;
    setMessage("");
    setUploadedFiles([]);
    
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    try {
      await sendMessageMutation.mutateAsync(messageToSend);
      onSendMessage?.();
    } catch (error) {
      // Error handling is done in the mutation
    }
  }, [message, conversationId, isStreaming, sendMessageMutation, onSendMessage]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const validFiles = files.filter(file => {
      const validTypes = [
        'text/plain',
        'text/csv',
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'image/jpeg',
        'image/png',
        'image/webp'
      ];
      return validTypes.includes(file.type) && file.size <= 10 * 1024 * 1024; // 10MB
    });

    if (validFiles.length !== files.length) {
      toast({
        title: "Invalid files",
        description: "Some files were skipped. Only text, PDF, Word documents, and images under 10MB are allowed.",
        variant: "destructive",
      });
    }

    validFiles.forEach(file => {
      uploadFileMutation.mutate(file);
    });
    
    setUploadedFiles(prev => [...prev, ...validFiles]);
    
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const insertQuickAction = (text: string) => {
    setMessage(prev => prev + (prev ? "\n\n" : "") + text);
    textareaRef.current?.focus();
  };

  const autoResize = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 150) + "px";
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-6">
      <div className="max-w-4xl mx-auto">
        {/* File Upload Area */}
        {uploadedFiles.length > 0 && (
          <div className="mb-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600">
            <div className="flex flex-wrap gap-2">
              {uploadedFiles.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-2 bg-white dark:bg-gray-600 px-3 py-2 rounded-lg text-sm"
                >
                  <FileText className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-700 dark:text-gray-300 truncate max-w-32">
                    {file.name}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-4 w-4 p-0 text-gray-400 hover:text-red-500"
                    onClick={() => removeFile(index)}
                    data-testid={`button-remove-file-${index}`}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Input Container */}
        <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl border border-gray-200 dark:border-gray-600 focus-within:border-orzion-primary dark:focus-within:border-orzion-primary transition-colors">
          <div className="flex items-end space-x-3 p-4">
            {/* Attachment Button */}
            <Button
              variant="ghost"
              size="sm"
              className="p-2 text-gray-400 hover:text-orzion-primary shrink-0"
              onClick={() => fileInputRef.current?.click()}
              disabled={disabled || isStreaming}
              data-testid="button-attachment"
            >
              <Paperclip className="h-5 w-5" />
            </Button>

            {/* Hidden File Input */}
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".txt,.csv,.pdf,.doc,.docx,.jpg,.jpeg,.png,.webp"
              onChange={handleFileUpload}
              className="hidden"
              data-testid="input-file-upload"
            />

            {/* Text Input */}
            <div className="flex-1">
              <Textarea
                ref={textareaRef}
                placeholder={
                  conversationId 
                    ? "Ask Orzion anything..." 
                    : "Start a new conversation..."
                }
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  autoResize();
                }}
                onKeyDown={handleKeyDown}
                className="min-h-[24px] max-h-[150px] resize-none border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                disabled={disabled || isStreaming}
                data-testid="textarea-message-input"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-2 shrink-0">
              {/* Voice Input */}
              <Button
                variant="ghost"
                size="sm"
                className="p-2 text-gray-400 hover:text-orzion-primary"
                disabled={disabled || isStreaming}
                data-testid="button-voice-input"
              >
                <Mic className="h-5 w-5" />
              </Button>

              {/* Send Button */}
              <Button
                onClick={handleSend}
                disabled={!message.trim() || !conversationId || disabled || isStreaming}
                className="bg-gradient-to-r from-orzion-primary to-purple-600 hover:from-orzion-primary-dark hover:to-purple-700 text-white p-2 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none transition-all duration-200"
                data-testid="button-send-message"
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              className="px-3 py-1.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm hover:bg-gray-200 dark:hover:bg-gray-600"
              onClick={() => insertQuickAction("Please review and optimize this code:")}
              disabled={disabled || isStreaming}
              data-testid="button-quick-code-review"
            >
              <Code className="h-4 w-4 mr-1" />
              Code Review
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="px-3 py-1.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm hover:bg-gray-200 dark:hover:bg-gray-600"
              onClick={() => insertQuickAction("Please analyze this data and provide insights:")}
              disabled={disabled || isStreaming}
              data-testid="button-quick-data-analysis"
            >
              <BarChart className="h-4 w-4 mr-1" />
              Data Analysis
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="px-3 py-1.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm hover:bg-gray-200 dark:hover:bg-gray-600"
              onClick={() => insertQuickAction("I need creative ideas for:")}
              disabled={disabled || isStreaming}
              data-testid="button-quick-creative-ideas"
            >
              <Lightbulb className="h-4 w-4 mr-1" />
              Creative Ideas
            </Button>
          </div>
          
          <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
            <span>⌘</span>
            <span>Enter to send</span>
            <span className="mx-2">•</span>
            <span>⇧</span>
            <span>Enter for new line</span>
          </div>
        </div>
      </div>
    </div>
  );
}
