"use client";

import * as React from "react";
import Image from "next/image";
import { cn, initials } from "@/lib/utils";

type Size = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

const sizeMap: Record<Size, string> = {
  xs: "h-7 w-7 text-[10px]",
  sm: "h-9 w-9 text-xs",
  md: "h-11 w-11 text-sm",
  lg: "h-14 w-14 text-base",
  xl: "h-20 w-20 text-xl",
  "2xl": "h-28 w-28 text-3xl",
};

export interface AvatarProps {
  name: string;
  src?: string;
  size?: Size;
  online?: boolean;
  ring?: boolean;
  className?: string;
}

export function Avatar({
  name,
  src,
  size = "md",
  online,
  ring,
  className,
}: AvatarProps) {
  const [failed, setFailed] = React.useState(false);
  const showImage = Boolean(src) && !failed;

  return (
    <span className={cn("relative inline-flex shrink-0", className)}>
      <span
        className={cn(
          "relative flex items-center justify-center overflow-hidden rounded-full bg-secondary font-bold text-primary",
          sizeMap[size],
          ring && "ring-2 ring-white",
        )}
      >
        {showImage ? (
          <Image
            src={src as string}
            alt={name}
            fill
            sizes="120px"
            className="object-cover"
            onError={() => setFailed(true)}
            unoptimized
          />
        ) : (
          <span aria-hidden>{initials(name)}</span>
        )}
      </span>
      {online && (
        <span
          aria-label="Online"
          className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-success"
        />
      )}
    </span>
  );
}
