import hero_modeling from "@/assets/hero_modeling.mp4";
import { Button } from "@/components/ui/button";
import GuestLayout from "@/layouts/guest-layout";

export default function Hero() {
  const handleClick = () => {
    const element = document.getElementById("feature");

    if (element) {
      window.scrollTo({top: element.offsetTop, left: 0, behavior:"smooth"})
    }
  }

  return (
    <section className="relative h-dvh overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={hero_modeling} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/30" />

      <GuestLayout className="relative z-10 flex h-full items-center">
        <div className="flex max-w-xl flex-col gap-6 text-white">
          <h1 className="text-4xl text-accent text-shadow-lg uppercase font-semibold leading-tight md:text-6xl">
            Wear what feels like you.
          </h1>
          <p className="text-base text-shadow-md md:text-lg">
            Everyday pieces in comfortable fits. Ask our assistant to find your
            size.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button id="my-button" onClick={handleClick} size="lg">
              Shop new arrivals
            </Button>
          </div>
        </div>
      </GuestLayout>
    </section>
  );
}
