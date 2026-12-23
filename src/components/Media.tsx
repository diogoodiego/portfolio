import Image from "next/image";

/** Fills its positioned parent. Screenshots keep their header (top); videos stay centered in the frame, unless position says otherwise. */
export const Media = ({ src, sizes, position }: { src: string; sizes: string; position?: string }) =>
  src.endsWith(".mp4") ? (
    <video src={src} autoPlay muted loop playsInline style={{ objectPosition: position }} className="absolute inset-0 w-full h-full object-center object-cover" />
  ) : (
    <Image src={src} alt="" fill sizes={sizes} style={{ objectPosition: position }} className="object-cover object-top" />
  );
