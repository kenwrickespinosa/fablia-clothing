import GuestLayout from "@/layouts/guest-layout";

export default function Navbar() {
  return (
    <section className="bg-foreground z-40 fixed w-full top-0 h-16 md:h-20">
      <GuestLayout className="flex items-center h-full">
        <p className="text-white text-2xl">Fablia</p>
      </GuestLayout>
    </section>
  );
}
