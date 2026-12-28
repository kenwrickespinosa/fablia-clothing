import casual from "@/assets/casual.webp";
import streetwear from "@/assets/streetwear.webp";
import pants from "@/assets/pants.webp";
import sleepwear from "@/assets/sleepwear.webp";
import { Button } from "@/components/ui/button";

type Highlight = {
  id: number;
  img: string;
  label: string;
};

const HIGHLIGHTS: Highlight[] = [
  { id: 2, img: streetwear, label: "Streetwear" },
  { id: 3, img: pants, label: "Pants" },
  { id: 1, img: casual, label: "Casual" },
  { id: 4, img: sleepwear, label: "Sleepwear" },
];

export default function Highlight() {
  return (
    <section>
      <ul className="grid grid-cols-1 md:h-dvh md:grid-cols-2 md:grid-rows-2">
        {HIGHLIGHTS.map((h) => (
          <li key={h.id} className="group relative h-80 overflow-hidden md:h-auto">
            <img
              src={h.img}
              className="h-full w-full z-10 object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent z-20" />

            <Button className="absolute cursor-pointer bottom-6 left-6 z-30 bg-transparent hover:bg-transparent">
              {h.label}
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}
