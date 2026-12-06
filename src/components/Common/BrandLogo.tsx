import Image from "next/image";
import Link from "next/link";
import { brandConfig } from "@/config/brand";

type BrandLogoProps = {
  size?: "sm" | "md";
};

const BrandLogo = ({ size = "md" }: BrandLogoProps) => {
  const iconSize = size === "sm" ? 36 : 44;

  return (
    <Link className="shrink-0 inline-flex items-center gap-2.5 group" href="/">
      <span className="relative inline-flex shrink-0 rounded-full ring-2 ring-[#D4AF37]/40 group-hover:ring-blue transition-all duration-200 overflow-hidden bg-dark">
        <Image
          src={brandConfig.logo}
          alt={`${brandConfig.name} Logo`}
          width={iconSize}
          height={iconSize}
          className="object-cover"
          priority
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-bold text-base sm:text-lg tracking-tight text-dark uppercase">
          Trimora <span className="text-blue">Traders</span>
        </span>
        <span className="text-[10px] font-medium tracking-wider text-dark-4 uppercase mt-0.5">
          {brandConfig.established} • COD Pakistan
        </span>
      </span>
    </Link>
  );
};

export default BrandLogo;
