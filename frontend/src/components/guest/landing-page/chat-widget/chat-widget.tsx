import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { MessageCircle } from "lucide-react";
import MessageList, { type ChatMessage, type Product } from "./message-list";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { SendHorizontal } from "lucide-react";
import { useState } from "react";

export default function ChatWidget() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [userInput, setUserInput] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async () => {
    const text = userInput.trim();
    if (!text || loading) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      text,
    };
    const next = [...messages, userMessage];

    setMessages(next);
    setUserInput("");
    setLoading(true);

    try {
      const API_URL = import.meta.env.VITE_API_URL;
      const response = await fetch(`${API_URL}/chat/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.slice(-10).map(({ role, text }) => ({ role, text })),
        }),
      });

      if (response.status === 429) {
        setMessages((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            role: "bot",
            text: `Slow down for a moment, we're pausing our conversation to keep things smoothly. 
            Please try after a few minutes.`,
          },
        ]);
        return;
      }

      if (!response.ok) throw new Error(`Response status: ${response.status}`);

      const data: { message: string; products: Product[] } = await response.json();

      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: "bot", text: data.message, products: data.products },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "bot",
          text: "Sorry, something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <Popover>
        <PopoverTrigger
          render={
            <Button
              size="icon"
              className="size-14 rounded-full shadow-lg cursor-pointer"
            >
              <MessageCircle className="size-6" />
              <span className="sr-only">Open chat</span>
            </Button>
          }
        />

        <PopoverContent
          side="top"
          align="end"
          className="flex bg-background h-128 w-[calc(100vw-2rem)] flex-col p-0 sm:w-88"
        >
          <div className="border-b p-4 font-medium">Fablia Assistant</div>

          <div className="flex-1 overflow-y-auto p-4">
            <MessageList messages={messages} loading={loading} />
          </div>

          <div className="border-t p-3">
            <InputGroup>
              <InputGroupInput
                value={userInput}
                autoComplete="off"
                placeholder={loading ? "Please wait" : "Reply"}
                disabled={loading}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  disabled={loading}
                  onClick={handleSendMessage}
                  className="cursor-pointer"
                >
                  <SendHorizontal />
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
