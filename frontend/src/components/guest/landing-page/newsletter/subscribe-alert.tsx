import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

export default function SubscribeAlert() {
  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          <Button className="cursor-pointer self-end h-12 md:h-16">
            Subscribe
          </Button>
        }
      >
        Show Dialog
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>For Demo Purposes</AlertDialogTitle>
          <AlertDialogDescription>
            This action doesn't do anything. This website
            mainly highlights the Chatbot Assistant.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            className="bg-primary hover:bg-primary text-white hover:text-white 
          cursor-pointer"
          >
            Close
          </AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
