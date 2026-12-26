import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import GuestLayout from "@/layouts/guest-layout";
import { Sparkles, Lightbulb, Truck, BadgePercent } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="h-dvh bg-white flex items-center md:pt-12">
      <GuestLayout className="flex flex-col items-center">
        <div className="flex flex-col gap-6 items-center">
          <p className="text-4xl text-center font-medium text-accent">
            Receive exclusive offers and updates
          </p>
          <p className="text-center line-clamp-3 md:w-180">
            Join our community for amazing deals, special discounts, the latest
            updates, and exciting offers delivered straight to your inbox.
          </p>
          <span className="flex flex-col mt-8 items-center w-full gap-4 md:flex-row md:w-140">
            <Input
              placeholder="Enter your email"
              autoComplete="off"
              className="h-16 shadow-lg"
            />
            <Button className="cursor-pointer self-end h-12 md:h-16">Subscribe</Button>
          </span>
        </div>

        <ul className="text-slate-600 text-center pt-20 grid grid-cols-2 grid-rows-2 gap-10 md:grid-cols-4 md:text-[14px]">
          <li className="flex flex-col items-center cursor-default">
            <Sparkles /> New Arrivals
          </li>
          <li className="flex flex-col items-center cursor-default">
            <Lightbulb /> Style Tips
          </li>
          <li className="flex flex-col items-center cursor-default">
            <Truck /> Shipping Deals
          </li>
          <li className="flex flex-col items-center cursor-default">
            <BadgePercent /> Members-only Sales
          </li>
        </ul>
      </GuestLayout>
    </section>
  );
}
