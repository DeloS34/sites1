import { ExternalIcon, TelegramIcon, TikTokIcon } from "@/components/ui/Icons";
import { authorLinks, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function AuthorLinks({
  className,
  linkClassName,
}: {
  className?: string;
  linkClassName?: string;
}) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {authorLinks.map((link) => (
        <a
          key={link.url}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${siteConfig.author.name} on ${link.label} — ${link.handle} (opens in a new tab)`}
          className={cn(
            "flex min-h-11 items-center gap-2 border border-line px-3.5 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-bone/80 transition-colors hover:border-bone hover:bg-bone hover:text-ink",
            linkClassName,
          )}
        >
          {link.label === "Telegram" ? (
            <TelegramIcon className="h-3.5 w-3.5" />
          ) : (
            <TikTokIcon className="h-3.5 w-3.5" />
          )}
          <span>{link.handle}</span>
          <ExternalIcon className="h-3 w-3 opacity-60" />
        </a>
      ))}
    </div>
  );
}
