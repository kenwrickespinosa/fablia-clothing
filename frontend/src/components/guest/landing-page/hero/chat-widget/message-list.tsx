import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Message, MessageContent } from "@/components/ui/message";

export default function MessageList() {
  return (
    <Message>
      <MessageContent>
        <Bubble>
          <BubbleContent>Hello! How can I help you?</BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  );
}
