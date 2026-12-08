import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  showWordmark = true,
  href = "/",
}: {
  className?: string;
  showWordmark?: boolean;
  href?: string;
}) {
  return (
    <Link
      href={href}
      aria-label="SWAP home"
      className={cn("inline-flex items-center gap-2.5", className)}
    >
      <span className="brand-gradient flex h-9 w-9 items-center justify-center rounded-xl shadow-[var(--shadow-brand)]">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 5H5m0 0v3M5 5l4 4" />
          <path d="M16 19h3m0 0v-3m0 3-4-4" />
          <path d="M12 20s-6.5-4.2-6.5-8.6A3.9 3.9 0 0 1 12 8.7a3.9 3.9 0 0 1 6.5 2.7C18.5 15.8 12 20 12 20Z" />
        </svg>
      </span>
      {showWordmark && (
        <span className="font-display text-xl font-extrabold tracking-tight text-ink">
          SWAP
        </span>
      )}
    </Link>
  );
}
