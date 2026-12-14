import { cn } from "@/lib/utils";

export function Marquee({
  items,
  className,
  reverse = false,
  ariaLabel,
}: {
  items: string[];
  className?: string;
  reverse?: boolean;
  ariaLabel?: string;
}) {
  const track = [...items, ...items];
  return (
    <div
      className={cn("group relative w-full overflow-hidden border-y border-line py-4", className)}
      aria-label={ariaLabel}
    >
      <div
        className={cn(
          "marquee-track items-center gap-8 whitespace-nowrap",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
        )}
      >
        {track.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-8">
            <span className="text-[0.62rem] font-bold uppercase tracking-[0.26em] text-muted">{item}</span>
            <span className="h-1 w-1 rotate-45 bg-red/80" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
