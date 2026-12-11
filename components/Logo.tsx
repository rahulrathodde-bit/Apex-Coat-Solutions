import Image from "next/image";
import { site } from "@/lib/site";

/** The original Apex Coat Solutions logo, displayed as supplied (never recoloured or stretched). */
export default function Logo({ className = "h-14 w-auto", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src={site.logoSrc}
      alt="Apex Coat Solutions logo"
      width={1499}
      height={300}
      priority={priority}
      className={`object-contain ${className}`}
    />
  );
}
