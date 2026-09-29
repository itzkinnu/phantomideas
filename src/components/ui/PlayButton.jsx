import Image from "next/image";

// Figma play mark: 182px ring with a right-pointing triangle, scaled with the banner
const PlayButton = ({ className = "" }) => (
  <span className={`relative grid aspect-square place-items-center ${className}`}>
    <Image src="/images/play-ring.svg" alt="" width={182} height={182} className="absolute inset-0 size-full" />
    <Image
      src="/images/play-triangle.svg"
      alt=""
      width={93.5307}
      height={81}
      className="h-auto w-[51%] translate-x-[8%] rotate-90"
    />
  </span>
);

export default PlayButton;
