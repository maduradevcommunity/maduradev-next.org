import type { SupabaseClient } from "@supabase/supabase-js";
import type { MarqueeItem, MarqueeTheme } from "@/components/announcement-marquee";

export interface MarqueeConfig {
  is_active: boolean;
  theme: MarqueeTheme;
  duration_seconds: number;
  dismissible: boolean;
  items: MarqueeItem[];
  updated_at?: string;
}

export const MARQUEE_STORAGE_PATH = "config/marquee.json";

export const DEFAULT_MARQUEE_CONFIG: MarqueeConfig = {
  is_active: true,
  theme: "primary",
  duration_seconds: 36,
  dismissible: true,
  items: [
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
  ],
};

// Lightweight server-side in-memory cache (60s TTL) so _site loader stays fast (0ms on warm hits)
const CACHE_TTL_MS = 60 * 1000;
let cachedConfig: MarqueeConfig | null = null;
let cacheExpiresAt = 0;

export function invalidateMarqueeCache() {
  cachedConfig = null;
  cacheExpiresAt = 0;
}

function sanitizeConfig(raw: unknown): MarqueeConfig {
  if (!raw || typeof raw !== "object") {
    return DEFAULT_MARQUEE_CONFIG;
  }

  const obj = raw as Record<string, unknown>;
  const validThemes: MarqueeTheme[] = [
    "primary",
    "celebration",
    "urgent",
    "neutral",
  ];
  const theme = validThemes.includes(obj.theme as MarqueeTheme)
    ? (obj.theme as MarqueeTheme)
    : DEFAULT_MARQUEE_CONFIG.theme;

  const duration = Number(obj.duration_seconds);
  const duration_seconds =
    Number.isFinite(duration) && duration >= 12 && duration <= 120
      ? Math.round(duration)
      : DEFAULT_MARQUEE_CONFIG.duration_seconds;

  const rawItems = Array.isArray(obj.items) ? obj.items : [];
  const items: MarqueeItem[] = rawItems
    .filter(
      (item): item is Record<string, unknown> =>
        Boolean(item) &&
        typeof item === "object" &&
        typeof (item as Record<string, unknown>).text === "string" &&
        ((item as Record<string, unknown>).text as string).trim().length > 0
    )
    .map((item, idx) => ({
      id:
        typeof item.id === "string" && item.id.trim()
          ? item.id.trim()
          : `item-${idx + 1}`,
      badge:
        typeof item.badge === "string" && item.badge.trim()
          ? item.badge.trim()
          : undefined,
      text: (item.text as string).trim(),
      href:
        typeof item.href === "string" && item.href.trim()
          ? item.href.trim()
          : undefined,
    }));

  return {
    is_active:
      typeof obj.is_active === "boolean"
        ? obj.is_active
        : DEFAULT_MARQUEE_CONFIG.is_active,
    theme,
    duration_seconds,
    dismissible:
      typeof obj.dismissible === "boolean"
        ? obj.dismissible
        : DEFAULT_MARQUEE_CONFIG.dismissible,
    items,
    updated_at:
      typeof obj.updated_at === "string" ? obj.updated_at : undefined,
  };
}

/**
 * Fetch marquee config from Supabase Storage (with 60s in-memory cache).
 * Pass bypassCache=true in admin dashboard so edits always reflect immediately.
 */
export async function getMarqueeConfig(
  adminClient: SupabaseClient,
  options?: { bypassCache?: boolean }
): Promise<MarqueeConfig> {
  const now = Date.now();
  if (!options?.bypassCache && cachedConfig && now < cacheExpiresAt) {
    return cachedConfig;
  }

  try {
    const {
      data: { publicUrl },
    } = adminClient.storage.from("images").getPublicUrl(MARQUEE_STORAGE_PATH);

    // Append cache-buster only when fetching fresh from origin (server-side)
    const res = await fetch(`${publicUrl}?v=${now}`, {
      signal: AbortSignal.timeout(2500),
    });

    if (!res.ok) {
      cachedConfig = DEFAULT_MARQUEE_CONFIG;
      cacheExpiresAt = now + CACHE_TTL_MS;
      return DEFAULT_MARQUEE_CONFIG;
    }

    const parsed = await res.json();
    const config = sanitizeConfig(parsed);
    cachedConfig = config;
    cacheExpiresAt = now + CACHE_TTL_MS;
    return config;
  } catch {
    return cachedConfig ?? DEFAULT_MARQUEE_CONFIG;
  }
}

/**
 * Save marquee config to Supabase Storage and immediately refresh server cache.
 */
export async function saveMarqueeConfig(
  adminClient: SupabaseClient,
  config: MarqueeConfig
): Promise<{ success: boolean; error?: string; config?: MarqueeConfig }> {
  const sanitized = sanitizeConfig({
    ...config,
    updated_at: new Date().toISOString(),
  });

  const payload = Buffer.from(JSON.stringify(sanitized, null, 2), "utf-8");

  const { error } = await adminClient.storage
    .from("images")
    .upload(MARQUEE_STORAGE_PATH, payload, {
      upsert: true,
      contentType: "application/json",
      cacheControl: "0",
    });

  if (error) {
    return { success: false, error: error.message };
  }

  cachedConfig = sanitized;
  cacheExpiresAt = Date.now() + CACHE_TTL_MS;
  return { success: true, config: sanitized };
}
