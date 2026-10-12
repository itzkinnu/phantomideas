import Image from "next/image";
import AutoplayVideo from "@/components/ui/AutoplayVideo";
import { asset } from "@/lib/asset";

// Renders a media item from the works data: an image, or a muted looping video
const Media = ({ item, sizes, preload = false, className = "" }) =>
  item.type === "video" ? (
    <AutoplayVideo
      src={item.src}
      poster={item.poster}
      alt={item.alt}
      className={`object-cover ${className}`}
    />
  ) : (
    <Image
      src={asset(item.src)}
      alt={item.alt}
      width={item.width}
      height={item.height}
      sizes={sizes}
      preload={preload}
      style={item.position ? { objectPosition: item.position } : undefined}
      className={`object-cover ${className}`}
    />
  );

export default Media;
