import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import { 
  Copy, 
  Share, 
  ThumbsUp, 
  ThumbsDown, 
  Bot, 
  User,
  Check
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Message as MessageType } from "@shared/schema";

interface MessageProps {
  message: MessageType;
  isLast?: boolean;
}

export function Message({ message, isLast }: MessageProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";
  const isError = message.metadata?.error;

  const formatTime = (date: string | Date) => {
    return new Date(date).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy message:", err);
    }
  };

  const shareMessage = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Orzion Chat Message',
          text: message.content,
        });
      } catch (err) {
        console.error("Failed to share:", err);
      }
    } else {
      copyMessage();
    }
  };

  // Parse code blocks from message content
  const parseContent = (content: string) => {
    const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = codeBlockRegex.exec(content)) !== null) {
      // Add text before code block
      if (match.index > lastIndex) {
        parts.push({
          type: 'text',
          content: content.slice(lastIndex, match.index),
        });
      }

      // Add code block
      parts.push({
        type: 'code',
        language: match[1] || 'javascript',
        content: match[2],
      });

      lastIndex = match.index + match[0].length;
    }

    // Add remaining text
    if (lastIndex < content.length) {
      parts.push({
        type: 'text',
        content: content.slice(lastIndex),
      });
    }

    return parts.length > 0 ? parts : [{ type: 'text', content }];
  };

  const contentParts = parseContent(message.content);

  return (
    <div className={cn(
      "flex animate-slide-up",
      isUser ? "justify-end" : "justify-start"
    )}>
      <div className="max-w-3xl">
        <div className={cn(
          "flex items-start space-x-3",
          isUser ? "flex-row-reverse space-x-reverse" : ""
        )}>
          {/* Avatar */}
          <div className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
            isUser 
              ? "bg-gradient-to-br from-orzion-secondary to-emerald-600"
              : "bg-gradient-to-br from-orzion-primary to-purple-600"
          )}>
            {isUser ? (
              <User className="h-4 w-4 text-white" />
            ) : (
              <Bot className="h-4 w-4 text-white" />
            )}
          </div>

          {/* Message Content */}
          <div className={cn(
            "p-4 rounded-2xl shadow-lg",
            isUser 
              ? "bg-gradient-to-r from-orzion-primary to-purple-600 text-white rounded-br-md"
              : "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-bl-md",
            isError && "border-2 border-red-300 dark:border-red-700"
          )}>
            <div className="space-y-4">
              {contentParts.map((part, index) => (
                <div key={index}>
                  {part.type === 'text' ? (
                    <p className="whitespace-pre-wrap leading-relaxed">
                      {part.content}
                    </p>
                  ) : (
                    <CodeBlock 
                      code={part.content} 
                      language={part.language}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Message Footer */}
        <div className={cn(
          "flex items-center justify-between mt-2",
          isUser ? "flex-row-reverse" : "",
          isUser ? "mr-11" : "ml-11"
        )}>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {formatTime(message.createdAt)}
          </p>
          
          {!isUser && (
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                onClick={copyMessage}
                data-testid={`button-copy-${message.id}`}
              >
                {copied ? (
                  <Check className="h-3 w-3" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                onClick={shareMessage}
                data-testid={`button-share-${message.id}`}
              >
                <Share className="h-3 w-3" />
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 text-gray-400 hover:text-green-500"
                data-testid={`button-thumbs-up-${message.id}`}
              >
                <ThumbsUp className="h-3 w-3" />
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 text-gray-400 hover:text-red-500"
                data-testid={`button-thumbs-down-${message.id}`}
              >
                <ThumbsDown className="h-3 w-3" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
