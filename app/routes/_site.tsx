import { useState } from "react";
import { Outlet, useLoaderData } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import Header from "@/components/header";
import AnnouncementMarquee from "@/components/announcement-marquee";
import Footer from "@/components/footer";
import MobileNav from "@/components/MobileNav";
import { Toaster } from "sonner";
import { appleSprings } from "@/lib/springs";
import { createAdminClient } from "@/lib/supabase/admin";
import { getMarqueeConfig } from "@/lib/marquee";

export async function loader() {
  const adminClient = createAdminClient();
  const marquee = await getMarqueeConfig(adminClient);
  return { marquee };
}

export default function SiteLayout() {
  const { marquee } = useLoaderData<typeof loader>();
  const [dismissed, setDismissed] = useState(false);

  const showMarquee =
    !dismissed && marquee.is_active && marquee.items.length > 0;

  return (
    <div className="flex min-h-screen flex-col">
      <header className="fixed top-0 inset-x-0 z-50">
        <Header />
        <AnimatePresence initial={false}>
          {showMarquee && (
            <motion.div
              key="announcement-marquee"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={appleSprings.snappy}
              className="overflow-hidden"
            >
              <AnnouncementMarquee
                items={marquee.items}
                theme={marquee.theme}
                durationSeconds={marquee.duration_seconds}
                dismissible={marquee.dismissible}
                onDismiss={() => setDismissed(true)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <div
        className={`flex-1 flex flex-col transition-[padding-top] duration-300 ease-out ${
          showMarquee ? "pt-9" : "pt-0"
        }`}
      >
        <Outlet />
      </div>

      <Footer />
      <MobileNav />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "hsl(var(--card))",
            color: "hsl(var(--card-foreground))",
            border: "1px solid hsl(var(--border))",
          },
        }}
      />
    </div>
  );
}
