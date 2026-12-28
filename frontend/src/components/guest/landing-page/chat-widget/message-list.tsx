import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Message, MessageContent } from "@/components/ui/message";
import { useEffect, useRef } from "react";
import ProductCard from "./product-card";

export type SizeOption = { size: string; price: number };

export type Product = {
  id: number;
  name: string;
  gender: string;
  color: string;
  options: SizeOption[];
  image_url: string | null;
};

export type ChatMessage = {
  id: string;
  role: "user" | "bot";
  text: string;
  products?: Product[];
};

type MessageListProps = {
  messages: ChatMessage[];
  loading: boolean;
};

export default function MessageList({ messages, loading }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef?.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  }, [messages]);

  return (
    <div className="flex flex-col gap-3">
      <Message>
        <MessageContent>
          <Bubble>
            <BubbleContent>
              Hi there! I'm your Fablia fashion assistant. How can I help you?
            </BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>

      {messages.map((m) => {
        const isUser = m.role === "user";

        return (
          <Message key={m.id} align={isUser ? "end" : "start"}>
            <MessageContent>
              <Bubble
                align={isUser ? "end" : "start"}
                variant={isUser ? "muted" : undefined}
              >
                <BubbleContent>{m.text}</BubbleContent>
              </Bubble>

              {m.products && m.products.length > 0 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {m.products
                    .filter((p) => p.options.length > 0)
                    .map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                </div>
              )}
            </MessageContent>
          </Message>
        );
      })}

      {loading && (
        <Message>
          <MessageContent>
            <p className="animate-pulse text-sm text-muted-foreground">
              typing...
            </p>
          </MessageContent>
        </Message>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
