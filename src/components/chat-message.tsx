"use client";

import { cn } from "@/lib/utils";
import { User, Bot } from "lucide-react";
import { useEffect, useState } from "react";

interface ChatMessageProps {
  role: "user" | "bot";
  content: string;
  isStreaming?: boolean;
}

export function ChatMessage({ role, content, isStreaming }: ChatMessageProps) {
  const [displayedContent, setDisplayedContent] = useState(isStreaming ? "" : content);

  useEffect(() => {
    if (isStreaming && content.length > displayedContent.length) {
      const timeout = setTimeout(() => {
        setDisplayedContent(content.slice(0, displayedContent.length + 2));
      }, 15);
      return () => clearTimeout(timeout);
    }
  }, [content, displayedContent, isStreaming]);

  return (
    <div
      className={cn(
        "flex w-full items-start gap-4 mb-6 animate-stream",
        role === "user" ? "flex-row-reverse" : "flex-row"
      )}
    >
      <div
        className={cn(
          "flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-md border shadow-sm",
          role === "user" 
            ? "bg-primary border-primary/20 text-primary-foreground" 
            : "bg-muted border-border text-muted-foreground"
        )}
      >
        {role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>
      <div
        className={cn(
          "flex max-w-[80%] flex-col gap-2 rounded-2xl px-4 py-3 text-sm md:text-base",
          role === "user"
            ? "bg-primary text-primary-foreground rounded-tr-none"
            : "bg-secondary text-foreground rounded-tl-none border border-border/50"
        )}
      >
        <p className="whitespace-pre-wrap leading-relaxed">
          {isStreaming ? displayedContent : content}
        </p>
      </div>
    </div>
  );
}