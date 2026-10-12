import FadeIn from "@/components/ui/FadeIn";
import Media from "@/components/ui/Media";

// half: square, two per row (868px each at 1920). full: 16:9 across the page (1800 × 1013).
const LAYOUTS = {
  half: {
    className: "aspect-square",
    sizes: "(min-width: 1920px) 868px, (min-width: 768px) 47vw, 94vw",
  },
  full: {
    className: "aspect-1800/1013 md:col-span-2",
    sizes: "(min-width: 1920px) 1800px, 94vw",
  },
};

const WorkGallery = ({ items }) => (
  <ul className="grid gap-4 md:grid-cols-2 md:gap-[min(3.33vw,64px)]">
    {items.map((item, i) => {
      const layout = LAYOUTS[item.layout] ?? LAYOUTS.full;
      // Stagger only the second of a pair, so a row reads left to right
      const delay =
        item.layout === "half" && items[i - 1]?.layout === "half" ? 120 : 0;
      return (
        <FadeIn
          as="li"
          key={`${item.src}-${i}`}
          delay={delay}
          className={`overflow-hidden bg-placeholder ${layout.className}`}
        >
          <Media item={item} sizes={layout.sizes} className="size-full" />
        </FadeIn>
      );
    })}
  </ul>
);

export default WorkGallery;
