import Image from "next/image";
import { company } from "../company";

export function CompanyLogo({ eager = false }: { eager?: boolean }) {
  return (
    <span className="block w-12 min-[360px]:w-15 md:w-17 shrink-0 overflow-hidden rounded-sm bg-white">
      {/* Offset the extra white space above the emblem in the supplied artwork. */}
      <Image
        src={company.logo}
        width={1331}
        height={1182}
        sizes="(min-width: 768px) 68px, (min-width: 360px) 60px, 48px"
        loading={eager ? "eager" : "lazy"}
        alt=""
        className="block w-full h-auto -translate-y-[7%]"
      />
    </span>
  );
}
