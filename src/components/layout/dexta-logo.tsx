import Image from "next/image";
import { cn } from "@/lib/cn";

export function DextaLogo({
  className,
  size = "sm",
}: {
  className?: string | undefined;
  size?: "sm" | "md" | undefined;
}) {
  const dims = size === "md" ? "h-7.25 w-36" : "h-5.5 w-28";

  return (
    <span className={cn("relative inline-block overflow-hidden select-none", dims, className)}>
      <Image
        src="/images/brand/logo-white.png"
        alt="Dexta Africa"
        width={144}
        height={29}
        priority
        className="pointer-events-none absolute -top-[40.88%] -left-[4.12%] h-[181.22%] w-[108.07%] max-w-none object-cover"
      />
    </span>
  );
}
