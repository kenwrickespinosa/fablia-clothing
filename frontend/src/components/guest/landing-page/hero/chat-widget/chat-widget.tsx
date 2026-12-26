import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { MessageCircle } from "lucide-react";
import MessageList from "./message-list";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { SendHorizontal } from "lucide-react";

export default function ChatWidget() {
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
            <MessageList />
          </div>
          <div className="border-t p-3">
            <InputGroup>
              <InputGroupInput placeholder="Reply" />
              <InputGroupAddon align="inline-end">
                <InputGroupButton onClick={() => alert("Sent!")} className="cursor-pointer">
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
