import { motion, type Variants } from "motion/react";
import { Send, Users } from "lucide-react";
import { Link } from "react-router";
import { appleSprings } from "@/lib/springs";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
};

const itemVariants: Variants = {
  hidden: { y: 16, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: appleSprings.default,
  },
};

export default function HeroSection() {
  return (
    <section className="relative overflow-x-clip bg-background pt-24 pb-12 sm:pt-28 md:py-24">
      {/* Dot Grid Background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, #0058be 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
        {/* Left Content */}
        <motion.div
          className="lg:col-span-7"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full mb-5 sm:mb-6"
          >
            <span className="font-label text-[10px] font-bold uppercase tracking-widest">
              Est. 2021
            </span>
            <span className="w-1 h-1 rounded-full bg-primary" />
            <span className="font-label text-[10px] font-bold uppercase tracking-widest">
              Madura Developer
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-[2.5rem] sm:text-6xl md:text-7xl lg:text-8xl font-black text-foreground leading-[0.98] sm:leading-[0.92] tracking-tighter mb-5 sm:mb-8 font-display"
          >
            Ruang Kolaborasi <br />
            <span className="text-primary italic">Developer Madura</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-sm sm:text-base md:text-xl text-foreground/75 dark:text-muted-foreground max-w-xl leading-relaxed mb-7 sm:mb-10"
          >
            MaduraDev adalah jaringan kolaborasi terbuka antardeveloper di Madura. Kami hadir sebagai jembatan penghubung bagi para pegiat IT dan komunitas lokal untuk belajar, berbagi, dan berjejaring bersama secara mandiri dan inklusif.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4"
          >
            <Link to="/telegram" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl font-bold text-base sm:text-lg hover:bg-primary/90 transition-all editorial-shadow active:scale-95 cursor-pointer">
                <Send size={18} />
                Join Telegram Group
              </button>
            </Link>
            <Link to="/events" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto flex items-center justify-center gap-2 border-2 border-border/60 text-foreground px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl font-bold text-base sm:text-lg hover:bg-muted/50 transition-all active:scale-95 cursor-pointer">
                Explore Events
              </button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Right Image Card */}
        <motion.div
          className="lg:col-span-5 relative"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={appleSprings.gentle}
        >
          <div className="aspect-[4/3] sm:aspect-square rounded-2xl sm:rounded-3xl overflow-hidden editorial-shadow bg-muted border border-border/50 relative group">
            <img
              src="/bersama.webp"
              alt="Community Collaboration"
              width={1000}
              height={563}
              fetchPriority="high"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover md:grayscale md:group-hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 p-3.5 sm:p-5 bg-slate-950/75 backdrop-blur-md rounded-xl sm:rounded-2xl border border-white/15 shadow-lg">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="flex -space-x-2.5 sm:-space-x-3 shrink-0">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-slate-900 bg-primary/25 flex items-center justify-center overflow-hidden"
                    >
                      <Users size={16} className="text-primary sm:w-5 sm:h-5" />
                    </div>
                  ))}
                </div>
                <div>
                  <p className="font-bold text-xs sm:text-sm text-white leading-tight">
                    840+ Members
                  </p>
                  <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5">
                    Active in community
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -top-6 -right-6 w-32 h-32 border-t-4 border-r-4 border-secondary opacity-20 hidden md:block" />
          <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-primary rounded-full blur-3xl opacity-20" />
        </motion.div>
      </div>
    </section>
  );
}
