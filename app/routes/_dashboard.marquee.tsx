import { useState, useEffect } from "react";
import { useLoaderData, useFetcher } from "react-router";
import { createClient as createServerClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  getMarqueeConfig,
  saveMarqueeConfig,
  DEFAULT_MARQUEE_CONFIG,
  type MarqueeConfig,
} from "@/lib/marquee";
import AnnouncementMarquee, {
  type MarqueeItem,
  type MarqueeTheme,
} from "@/components/announcement-marquee";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Megaphone,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Save,
  RotateCcw,
  Loader2,
  Sparkles,
  Eye,
  Link2,
  Gauge,
} from "lucide-react";
import { toast } from "sonner";

export const meta = () => [
  { title: "Marquee & Ucapan - Dashboard MaduraDev" },
];

export async function loader() {
  const adminClient = createAdminClient();
  const config = await getMarqueeConfig(adminClient, { bypassCache: true });
  return { config };
}

export async function action({ request }: { request: Request }) {
  const supabase = createServerClient(request);
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return new Response(
      JSON.stringify({ success: false, error: "Unauthorized" }),
      { status: 401, headers: { "Content-Type": "application/json" } }
    );
  }

  const adminClient = createAdminClient();
  const { data: profile } = await adminClient
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile || profile.role !== "admin") {
    return new Response(
      JSON.stringify({ success: false, error: "Hanya admin yang diizinkan" }),
      { status: 403, headers: { "Content-Type": "application/json" } }
    );
  }

  const formData = await request.formData();
  const intent = formData.get("intent");

  if (intent === "reset") {
    const result = await saveMarqueeConfig(adminClient, DEFAULT_MARQUEE_CONFIG);
    if (!result.success) {
      return new Response(
        JSON.stringify({ success: false, error: result.error }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }
    return new Response(
      JSON.stringify({
        success: true,
        intent: "reset",
        config: result.config,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }

  if (intent === "save") {
    try {
      const rawPayload = formData.get("payload") as string;
      const parsed = JSON.parse(rawPayload) as MarqueeConfig;
      const result = await saveMarqueeConfig(adminClient, parsed);

      if (!result.success) {
        return new Response(
          JSON.stringify({ success: false, error: result.error }),
          { status: 500, headers: { "Content-Type": "application/json" } }
        );
      }

      return new Response(
        JSON.stringify({
          success: true,
          intent: "save",
          config: result.config,
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    } catch (err: any) {
      return new Response(
        JSON.stringify({
          success: false,
          error: err.message || "Payload tidak valid",
        }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }
  }

  return new Response(
    JSON.stringify({ success: false, error: "Aksi tidak dikenal" }),
    { status: 400, headers: { "Content-Type": "application/json" } }
  );
}

const THEME_OPTIONS: {
  value: MarqueeTheme;
  label: string;
  description: string;
  dotClass: string;
  ringClass: string;
}[] = [
  {
    value: "primary",
    label: "Primary (Biru)",
    description: "Default MaduraDev",
    dotClass: "bg-primary",
    ringClass: "border-primary bg-primary/10",
  },
  {
    value: "celebration",
    label: "Perayaan (Emerald)",
    description: "Hari Raya, Ramadhan, HUT",
    dotClass: "bg-emerald-500",
    ringClass: "border-emerald-500 bg-emerald-500/10",
  },
  {
    value: "urgent",
    label: "Penting (Amber)",
    description: "Deadline / Info Event",
    dotClass: "bg-amber-500",
    ringClass: "border-amber-500 bg-amber-500/10",
  },
  {
    value: "neutral",
    label: "Netral (Minimalis)",
    description: "Abu-abu kaca lembut",
    dotClass: "bg-muted-foreground",
    ringClass: "border-foreground/40 bg-muted/70",
  },
];

const QUICK_PRESETS: {
  label: string;
  theme: MarqueeTheme;
  item: Omit<MarqueeItem, "id">;
}[] = [
  {
    label: "Selamat Hari Raya",
    theme: "celebration",
    item: {
      badge: "Hari Raya",
      text: "Selamat Hari Raya Idul Fitri! Mohon maaf lahir dan batin dari seluruh teman-teman MaduraDev.",
    },
  },
  {
    label: "Marhaban ya Ramadhan",
    theme: "celebration",
    item: {
      badge: "Ramadhan",
      text: "Marhaban ya Ramadhan — semoga ibadah dan karya kita di bulan suci penuh berkah.",
    },
  },
  {
    label: "Dirgahayu RI",
    theme: "urgent",
    item: {
      badge: "Dirgahayu RI",
      text: "Dirgahayu Republik Indonesia! Mari terus berkarya dan membangun inovasi teknologi dari Madura.",
    },
  },
  {
    label: "Tahun Baru",
    theme: "primary",
    item: {
      badge: "Tahun Baru",
      text: "Selamat Tahun Baru! Siapkan resolusi coding dan kolaborasi seru bersama developer Madura.",
    },
  },
];

export default function DashboardMarqueePage() {
  const { config: initialConfig } = useLoaderData<typeof loader>();
  const fetcher = useFetcher<{
    success: boolean;
    intent?: string;
    error?: string;
    config?: MarqueeConfig;
  }>();

  const [isActive, setIsActive] = useState(initialConfig.is_active);
  const [theme, setTheme] = useState<MarqueeTheme>(initialConfig.theme);
  const [durationSeconds, setDurationSeconds] = useState(
    initialConfig.duration_seconds
  );
  const [dismissible, setDismissible] = useState(initialConfig.dismissible);
  const [items, setItems] = useState<MarqueeItem[]>(initialConfig.items);

  const isSaving = fetcher.state !== "idle";

  useEffect(() => {
    if (fetcher.state === "idle" && fetcher.data) {
      if (fetcher.data.success) {
        if (fetcher.data.config) {
          setIsActive(fetcher.data.config.is_active);
          setTheme(fetcher.data.config.theme);
          setDurationSeconds(fetcher.data.config.duration_seconds);
          setDismissible(fetcher.data.config.dismissible);
          setItems(fetcher.data.config.items);
        }
        toast.success(
          fetcher.data.intent === "reset"
            ? "Marquee dikembalikan ke pengaturan default"
            : "Perubahan marquee berhasil disimpan dan aktif!"
        );
      } else if (fetcher.data.error) {
        toast.error(fetcher.data.error);
      }
    }
  }, [fetcher.state, fetcher.data]);

  const handleAddItem = () => {
    setItems((prev) => [
      ...prev,
      {
        id: `item-${Date.now()}`,
        badge: "Info",
        text: "",
        href: "",
      },
    ]);
  };

  const handleUpdateItem = (
    index: number,
    field: keyof MarqueeItem,
    value: string
  ) => {
    setItems((prev) =>
      prev.map((item, idx) =>
        idx === index ? { ...item, [field]: value } : item
      )
    );
  };

  const handleRemoveItem = (index: number) => {
    setItems((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleMoveItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    setItems((prev) => {
      const next = [...prev];
      const temp = next[index];
      next[index] = next[target];
      next[target] = temp;
      return next;
    });
  };

  const handleApplyPreset = (preset: (typeof QUICK_PRESETS)[number]) => {
    setTheme(preset.theme);
    setIsActive(true);
    setItems((prev) => [
      {
        id: `preset-${Date.now()}`,
        ...preset.item,
      },
      ...prev,
    ]);
    toast.info(`Preset "${preset.label}" ditambahkan ke urutan teratas. Klik Simpan untuk menerbitkan.`);
  };

  const handleSave = () => {
    const validItems = items.filter((item) => item.text.trim().length > 0);
    if (isActive && validItems.length === 0) {
      toast.error("Tambahkan minimal satu teks ucapan/pengumuman jika marquee aktif.");
      return;
    }

    const payload: MarqueeConfig = {
      is_active: isActive,
      theme,
      duration_seconds: Math.min(120, Math.max(12, Number(durationSeconds) || 36)),
      dismissible,
      items: validItems,
    };

    const fd = new FormData();
    fd.append("intent", "save");
    fd.append("payload", JSON.stringify(payload));
    fetcher.submit(fd, { method: "post" });
  };

  const handleReset = () => {
    const fd = new FormData();
    fd.append("intent", "reset");
    fetcher.submit(fd, { method: "post" });
  };

  const previewItems = items.filter((i) => i.text.trim().length > 0);

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight font-display flex items-center gap-2.5">
            <Megaphone className="h-7 w-7 text-primary" />
            Marquee & Ucapan
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Kelola pita pengumuman berjalan (*Apple Translucent Strip*) yang tampil di bawah navbar seluruh halaman situs.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            disabled={isSaving}
            className="gap-2"
          >
            <RotateCcw className="h-4 w-4" />
            Reset Default
          </Button>
          <Button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="gap-2 shadow-sm shadow-primary/20"
          >
            {isSaving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            Simpan Perubahan
          </Button>
        </div>
      </div>

      {/* Live Preview Card */}
      <Card className="overflow-hidden border-primary/20">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <CardTitle className="text-base flex items-center gap-2">
                <Eye className="h-4 w-4 text-primary" />
                Live Preview
              </CardTitle>
              <CardDescription>
                Tampilan real-time sebelum Anda menyimpan perubahan.
              </CardDescription>
            </div>
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                isActive && previewItems.length > 0
                  ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {isActive && previewItems.length > 0 ? "Aktif" : "Nonaktif"}
            </span>
          </div>
        </CardHeader>
        <CardContent className="p-0 border-t border-border/60 bg-background">
          {isActive && previewItems.length > 0 ? (
            <AnnouncementMarquee
              items={previewItems}
              theme={theme}
              durationSeconds={durationSeconds}
              dismissible={dismissible}
              onDismiss={() =>
                toast.info("Tombol tutup aktif — pengunjung dapat menyembunyikan pita ini.")
              }
            />
          ) : (
            <div className="h-12 flex items-center justify-center text-xs text-muted-foreground">
              Marquee sedang nonaktif atau belum memiliki teks ucapan.
            </div>
          )}
        </CardContent>
      </Card>

      {/* Display & Behavior Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle className="text-base">Pengaturan Tampilan</CardTitle>
            <CardDescription>
              Atur status aktif, tema warna, dan perilaku pita pengumuman.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Status Switches */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-border/70 bg-muted/20">
                <div>
                  <Label htmlFor="marquee-active" className="text-sm font-semibold">
                    Tampilkan Marquee
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Aktifkan di seluruh halaman publik
                  </p>
                </div>
                <Switch
                  checked={isActive}
                  onCheckedChange={setIsActive}
                />
              </div>

              <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-border/70 bg-muted/20">
                <div>
                  <Label htmlFor="marquee-dismissible" className="text-sm font-semibold">
                    Tombol Tutup (✕)
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Izinkan pengunjung menutup pita
                  </p>
                </div>
                <Switch
                  checked={dismissible}
                  onCheckedChange={setDismissible}
                />
              </div>
            </div>

            {/* Theme Selector */}
            <div className="space-y-2.5">
              <Label className="text-sm font-semibold">Preset Tema Warna</Label>
              <div className="grid grid-cols-2 gap-2.5">
                {THEME_OPTIONS.map((opt) => {
                  const selected = theme === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setTheme(opt.value)}
                      className={`flex items-start gap-3 p-3 rounded-xl border text-left transition-all cursor-pointer active:scale-[0.98] ${
                        selected
                          ? `${opt.ringClass} ring-1 ring-inset`
                          : "border-border/70 hover:bg-muted/40"
                      }`}
                    >
                      <span
                        className={`w-3 h-3 rounded-full mt-1 shrink-0 ${opt.dotClass}`}
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-foreground truncate">
                          {opt.label}
                        </p>
                        <p className="text-[11px] text-muted-foreground truncate">
                          {opt.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Speed Control */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="marquee-speed" className="text-sm font-semibold flex items-center gap-1.5">
                  <Gauge className="h-4 w-4 text-primary" />
                  Kecepatan Gerak (Durasi 1 Putaran)
                </Label>
                <span className="text-xs font-mono font-bold text-primary">
                  {durationSeconds} detik
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { label: "Cepat (22d)", value: 22 },
                  { label: "Normal (36d)", value: 36 },
                  { label: "Santai (50d)", value: 50 },
                ].map((preset) => (
                  <Button
                    key={preset.value}
                    type="button"
                    size="sm"
                    variant={durationSeconds === preset.value ? "default" : "outline"}
                    onClick={() => setDurationSeconds(preset.value)}
                    className="text-xs h-8"
                  >
                    {preset.label}
                  </Button>
                ))}
                <Input
                  id="marquee-speed"
                  type="number"
                  min={12}
                  max={120}
                  value={durationSeconds}
                  onChange={(e) =>
                    setDurationSeconds(Number(e.target.value) || 36)
                  }
                  className="w-24 h-8 text-xs"
                />
              </div>
              <p className="text-[11px] text-muted-foreground">
                Angka lebih kecil = bergerak lebih cepat. Rentang 12–120 detik.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Quick Seasonal Presets */}
        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              Preset Ucapan Cepat
            </CardTitle>
            <CardDescription>
              Klik satu kali untuk menambahkan template ucapan hari besar & menyesuaikan temanya.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {QUICK_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => handleApplyPreset(preset)}
                className="w-full p-3 rounded-xl border border-border/70 hover:border-primary/40 hover:bg-muted/40 text-left transition-all cursor-pointer active:scale-[0.98] space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-foreground">
                    + {preset.label}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                    {preset.item.badge}
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground line-clamp-2">
                  {preset.item.text}
                </p>
              </button>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Marquee Items Editor */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-4">
          <div>
            <CardTitle className="text-base">
              Daftar Teks Ucapan & Pengumuman ({items.length})
            </CardTitle>
            <CardDescription>
              Semua item di bawah akan diputar secara berurutan dan berulang mulus.
            </CardDescription>
          </div>
          <Button
            type="button"
            size="sm"
            onClick={handleAddItem}
            className="gap-1.5 shrink-0"
          >
            <Plus className="h-4 w-4" />
            Tambah Item
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-10 border border-dashed border-border rounded-2xl space-y-3">
              <p className="text-sm text-muted-foreground">
                Belum ada item ucapan atau pengumuman.
              </p>
              <Button type="button" variant="outline" size="sm" onClick={handleAddItem}>
                <Plus className="h-4 w-4 mr-1.5" />
                Tambah Item Pertama
              </Button>
            </div>
          ) : (
            items.map((item, idx) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl border border-border/70 bg-muted/15 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                    Item #{idx + 1}
                  </span>
                  <div className="flex items-center gap-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      disabled={idx === 0}
                      onClick={() => handleMoveItem(idx, -1)}
                      title="Pindah ke atas"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      disabled={idx === items.length - 1}
                      onClick={() => handleMoveItem(idx, 1)}
                      title="Pindah ke bawah"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-destructive hover:text-destructive hover:bg-destructive/10"
                      onClick={() => handleRemoveItem(idx)}
                      title="Hapus item"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                  <div className="md:col-span-3 space-y-1.5">
                    <Label className="text-xs">Badge (Opsional)</Label>
                    <Input
                      value={item.badge || ""}
                      onChange={(e) =>
                        handleUpdateItem(idx, "badge", e.target.value)
                      }
                      placeholder="Mis. Ucapan, Event"
                      className="h-9 text-xs"
                    />
                  </div>
                  <div className="md:col-span-6 space-y-1.5">
                    <Label className="text-xs">Teks Ucapan / Pengumuman *</Label>
                    <Input
                      value={item.text}
                      onChange={(e) =>
                        handleUpdateItem(idx, "text", e.target.value)
                      }
                      placeholder="Tulis ucapan atau info singkat..."
                      className="h-9 text-xs"
                      required
                    />
                  </div>
                  <div className="md:col-span-3 space-y-1.5">
                    <Label className="text-xs flex items-center gap-1">
                      <Link2 className="h-3 w-3" />
                      Link Tujuan (Opsional)
                    </Label>
                    <Input
                      value={item.href || ""}
                      onChange={(e) =>
                        handleUpdateItem(idx, "href", e.target.value)
                      }
                      placeholder="/events atau https://..."
                      className="h-9 text-xs"
                    />
                  </div>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
