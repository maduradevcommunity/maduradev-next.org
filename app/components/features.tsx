import { motion } from "motion/react";
import { GraduationCap, Users2, Sparkles, Network } from "lucide-react";

export default function BentoGrid() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-16">
          <h2 className="font-label text-xs sm:text-sm font-bold uppercase tracking-[0.25em] sm:tracking-[0.3em] text-primary mb-3">
            Open Collaborative Space
          </h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground font-display">
            Kenapa MaduraDev?
          </h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5 md:gap-6">
          {/* Card 1 - Belajar Bareng */}
          <motion.div
            whileHover={{ y: -6 }}
            className="col-span-2 bg-card border border-border/60 p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl editorial-shadow flex flex-col justify-between group hover:bg-primary transition-all duration-500"
          >
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary/10 rounded-xl sm:rounded-2xl flex items-center justify-center mb-5 sm:mb-10 group-hover:bg-white transition-colors">
              <GraduationCap className="text-primary w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div>
              <h4 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 group-hover:text-white font-display">
                Belajar Bareng
              </h4>
              <p className="text-sm sm:text-base text-foreground/75 dark:text-muted-foreground group-hover:text-white/85 leading-relaxed">
                Diskusi teknis harian dari level pemula hingga profesional untuk
                membedah teknologi terbaru.
              </p>
            </div>
          </motion.div>

          {/* Card 2 - Komunitas Supportif */}
          <motion.div
            whileHover={{ y: -6 }}
            className="col-span-2 bg-card/80 border border-border/60 p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl editorial-shadow flex flex-col justify-between group"
          >
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-secondary rounded-xl sm:rounded-2xl flex items-center justify-center mb-5 sm:mb-10">
              <Users2 className="text-primary w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div>
              <h4 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 font-display">
                Komunitas Supportif
              </h4>
              <p className="text-sm sm:text-base text-foreground/75 dark:text-muted-foreground leading-relaxed">
                Vibe komunitas yang positif tanpa toxic culture, saling bantu
                saat ada masalah (debugging) atau butuh saran karir.
              </p>
            </div>
          </motion.div>

          {/* Card 3 - Knowledge Sharing */}
          <motion.div
            whileHover={{ y: -6 }}
            className="col-span-1 md:col-span-2 lg:col-span-1 bg-card border border-border/60 p-4 sm:p-7 md:p-8 rounded-2xl sm:rounded-3xl flex flex-col items-center text-center group"
          >
            <div className="w-11 h-11 sm:w-14 sm:h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-primary/15 transition-colors">
              <Sparkles className="text-primary w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h4 className="text-base sm:text-xl font-bold mb-1.5 sm:mb-2 font-display leading-tight">
              Knowledge Sharing
            </h4>
            <p className="text-xs sm:text-sm text-foreground/75 dark:text-muted-foreground leading-relaxed">
              Webinar dan workshop rutin gratis.
            </p>
          </motion.div>

          {/* Card 4 - Networking */}
          <motion.div
            whileHover={{ y: -6 }}
            className="col-span-1 md:col-span-2 lg:col-span-1 bg-card border border-border/60 p-4 sm:p-7 md:p-8 rounded-2xl sm:rounded-3xl flex flex-col items-center text-center group"
          >
            <div className="w-11 h-11 sm:w-14 sm:h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-primary/15 transition-colors">
              <Network className="text-primary w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h4 className="text-base sm:text-xl font-bold mb-1.5 sm:mb-2 font-display leading-tight">
              Networking
            </h4>
            <p className="text-xs sm:text-sm text-foreground/75 dark:text-muted-foreground leading-relaxed">
              Terhubung dengan talent & mentor lokal.
            </p>
          </motion.div>

          {/* Stats Card */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="col-span-2 md:col-span-4 lg:col-span-2 bg-slate-950 border border-white/10 py-6 px-3 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl text-slate-50 relative overflow-hidden flex items-center"
          >
            {/* Ambient liquid glow in background */}
            <div className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 bg-primary/20 rounded-full blur-3xl" />
            <div className="pointer-events-none absolute -bottom-12 -left-12 w-36 h-36 bg-primary/10 rounded-full blur-3xl" />

            <div className="grid grid-cols-3 divide-x divide-white/10 w-full items-center relative z-10">
              <div className="text-center px-1 sm:px-4">
                <p className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
                  840+
                </p>
                <p className="font-label text-[9px] sm:text-[10px] md:text-xs uppercase tracking-wider sm:tracking-widest text-primary/70 mt-1">
                  Members
                </p>
              </div>

              <div className="text-center px-1 sm:px-4">
                <p className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
                  4
                </p>
                <p className="font-label text-[9px] sm:text-[10px] md:text-xs uppercase tracking-wider sm:tracking-widest text-primary/70 mt-1">
                  Kabupaten
                </p>
              </div>

              <div className="text-center px-1 sm:px-4">
                <p className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
                  100%
                </p>
                <p className="font-label text-[9px] sm:text-[10px] md:text-xs uppercase tracking-wider sm:tracking-widest text-primary/70 mt-1">
                  Terbuka
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
