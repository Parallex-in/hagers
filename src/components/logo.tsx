import { cn } from "@/lib/utils";

/**
 * Official brand mark (client, 2026-07-18): serif H and G split by a tall
 * thin bar — typeset live in Cormorant Garamond rather than shipped as a
 * raster so it stays crisp at every size and inherits currentColor.
 */
export function HgMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("flex items-center font-serif font-medium leading-none", className)}
    >
      <span className="pr-[0.22em]">H</span>
      <span className="h-[1.5em] w-px bg-current" />
      <span className="pl-[0.22em]">G</span>
    </span>
  );
}
