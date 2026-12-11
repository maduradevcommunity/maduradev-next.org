import { Link } from "react-router";
import { Sparkles, ArrowUpRight, X } from "lucide-react";

export type MarqueeTheme = "primary" | "celebration" | "urgent" | "neutral";

export interface MarqueeItem {
  id: string;
  badge?: string;
  text: string;
  href?: string;
}

export interface AnnouncementMarqueeProps {
  items?: MarqueeItem[];
  theme?: MarqueeTheme;
  durationSeconds?: number;
  dismissible?: boolean;
  onDismiss?: () => void;
}

const DEFAULT_ITEMS: MarqueeItem[] = [
  {
    id: "greeting-1",
    badge: "Ucapan",
    text: "Selamat datang di ruang kolaborasi terbuka developer Madura — mari belajar, berbagi, dan bertumbuh bersama.",
  },
  {
    id: "event-1",
    badge: "Event",
    text: "Jelajahi jadwal workshop, webinar, dan meetup terbaru di halaman Event.",
    href: "/events",
  },
  {
    id: "community-1",
    badge: "Komunitas",
    text: "Kenali berbagai komunitas teknologi independen di Pulau Madura lewat Direktori Komunitas.",
    href: "/community",
  },
  {
    id: "twibbon-1",
    badge: "Twibbon",
    text: "Buat frame foto MaduraDev secara instan 100% langsung di browser kamu.",
    href: "/twibbon",
  },
];

const THEME_STYLES: Record<
  MarqueeTheme,
  {
    bar: string;
    rim: string;
    badge: string;
    dot: string;
    icon: string;
    linkHover: string;
  }
> = {
  primary: {
    bar: "bg-primary/[0.08] dark:bg-primary/[0.14] border-b border-primary/15 text-foreground",
    rim: "via-primary/40",
    badge: "bg-primary/15 text-primary border-primary/20",
    dot: "bg-primary",
    icon: "text-primary",
    linkHover: "hover:text-primary",
  },
  celebration: {
    bar: "bg-emerald-500/[0.09] dark:bg-emerald-500/[0.14] border-b border-emerald-500/20 text-foreground",
    rim: "via-emerald-500/45",
    badge:
      "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/25",
    dot: "bg-emerald-500",
    icon: "text-emerald-600 dark:text-emerald-400",
    linkHover: "hover:text-emerald-600 dark:hover:text-emerald-400",
  },
  urgent: {
    bar: "bg-amber-500/[0.10] dark:bg-amber-500/[0.15] border-b border-amber-500/20 text-foreground",
    rim: "via-amber-500/45",
    badge:
      "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/25",
    dot: "bg-amber-500",
    icon: "text-amber-600 dark:text-amber-400",
    linkHover: "hover:text-amber-600 dark:hover:text-amber-400",
  },
  neutral: {
    bar: "bg-muted/75 dark:bg-muted/50 border-b border-border/50 text-foreground",
    rim: "via-foreground/20",
    badge: "bg-background/80 text-foreground border-border/70",
    dot: "bg-muted-foreground",
    icon: "text-muted-foreground",
    linkHover: "hover:text-primary",
  },
};

function MarqueeTrack({
  items,
  styles,
  ariaHidden = false,
}: {
  items: MarqueeItem[];
  styles: (typeof THEME_STYLES)[MarqueeTheme];
  ariaHidden?: boolean;
}) {
  return (
    <div
      className="flex shrink-0 items-center gap-8 pr-8"
      aria-hidden={ariaHidden}
    >
      {items.map((item) => {
        const content = (
          <span className="inline-flex items-center gap-2.5 text-xs font-medium tracking-tight whitespace-nowrap">
            {item.badge && (
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider leading-none ${styles.badge}`}
              >
                {item.badge}
              </span>
            )}
            <span className="text-foreground/90">{item.text}</span>
            {item.href && (
              <ArrowUpRight
                size={13}
                className={`opacity-65 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 ${styles.icon}`}
              />
            )}
          </span>
        );

        return (
          <div key={item.id} className="inline-flex items-center gap-8">
            {item.href ? (
              item.href.startsWith("/") ? (
                <Link
                  to={item.href}
                  tabIndex={ariaHidden ? -1 : undefined}
                  className={`group/link inline-flex items-center transition-colors ${styles.linkHover}`}
                >
                  {content}
                </Link>
              ) : (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={ariaHidden ? -1 : undefined}
                  className={`group/link inline-flex items-center transition-colors ${styles.linkHover}`}
                >
                  {content}
                </a>
              )
            ) : (
              <span className="inline-flex items-center">{content}</span>
            )}

            <Sparkles
              size={11}
              className={`shrink-0 opacity-50 ${styles.icon}`}
              aria-hidden="true"
            />
          </div>
        );
      })}
    </div>
  );
}

export default function AnnouncementMarquee({
  items = DEFAULT_ITEMS,
  theme = "primary",
  durationSeconds = 36,
  dismissible = true,
  onDismiss,
}: AnnouncementMarqueeProps) {
  if (!items || items.length === 0) return null;

  const styles = THEME_STYLES[theme];

  return (
    <div
      role="region"
      aria-label="Pengumuman dan Ucapan MaduraDev"
      className={`relative w-full h-9 backdrop-blur-xl backdrop-saturate-150 transition-colors select-none ${styles.bar}`}
    >
      {/* Subtle bottom rim light */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent ${styles.rim} to-transparent opacity-60`}
      />

      <div className="max-w-7xl mx-auto h-full px-3 sm:px-6 flex items-center gap-3">
        {/* Live status dot (desktop) */}
        <div className="hidden sm:flex items-center gap-1.5 shrink-0 pr-2 border-r border-border/40">
          <span className="relative flex h-2 w-2">
            <span
              className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 ${styles.dot}`}
            />
            <span
              className={`relative inline-flex rounded-full h-2 w-2 ${styles.dot}`}
            />
          </span>
          <span className="font-label text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            Info
          </span>
        </div>

        {/* Scrolling Track with smooth edge fade & pause-on-hover */}
        <div className="group relative flex-1 overflow-hidden marquee-mask">
          <div
            className="flex w-max animate-marquee group-hover:[animation-play-state:paused]"
            style={
              {
                "--marquee-duration": `${durationSeconds}s`,
              } as React.CSSProperties
            }
          >
            <MarqueeTrack items={items} styles={styles} />
            <MarqueeTrack items={items} styles={styles} ariaHidden />
          </div>
        </div>

        {/* Dismiss button */}
        {dismissible && onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Tutup pengumuman"
            className="shrink-0 p-1 rounded-full text-muted-foreground hover:text-foreground hover:bg-foreground/10 transition-all active:scale-90 cursor-pointer"
          >
            <X size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
