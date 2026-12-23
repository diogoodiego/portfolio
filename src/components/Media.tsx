import Image from "next/image";

/** Fills its positioned parent. Screenshots keep their header (top); videos stay centered in the frame. */
export const Media = ({ src, sizes }: { src: string; sizes: string }) =>
  src.endsWith(".mp4") ? (
    <video src={src} autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-center object-cover" />
  ) : (
    <Image src={src} alt="" fill sizes={sizes} className="object-cover object-top" />
  );
