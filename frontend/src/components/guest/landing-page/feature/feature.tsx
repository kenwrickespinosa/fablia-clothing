import GuestLayout from "@/layouts/guest-layout";

type Feature = {
  id: number,
  img: string,
  label: string,
}

const FEATURE: Feature[] = [
  {
    id: 1,
    img: "/images/bleach_wash_blue_resized.webp",
    label: "Bleach Wash Blue",
  },
  {
    id: 2,
    img: "/images/cozy_jacket_women_cream_resized.webp",
    label: "Cozy Cream",
  },
  {
    id: 3,
    img: "/images/poloshirt_men_blue_resized.webp",
    label: "Polo Shirt Blue",
  },
  {
    id: 4,
    img: "/images/polo_minimalist_cream_resized.webp",
    label: "Minimalist Cream",
  },
];

export default function Feature() {
  return (
    <section id="feature" className="min-h-dvh bg-white py-20 flex items-center">
      <GuestLayout>
        <div className="mb-10 flex flex-col gap-2 md:mb-14">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Just dropped
          </p>
          <h2 className="text-3xl font-semibold md:text-5xl">
            New Arrivals For You
          </h2>
        </div>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6">
          {FEATURE.map((f) => (
            <li key={f.id} className="group">
              <div className="overflow-hidden rounded-xl bg-muted">
                <img
                  src={f.img}
                  alt={f.label}
                  className="aspect-4/5 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mt-3 text-sm text-center font-serif md:text-base">{f.label}</p>
            </li>
          ))}
        </ul>
      </GuestLayout>
    </section>
  );
}
