import { motion } from "motion/react";
import { Link } from "react-router";
import { Send } from "lucide-react";

export default function CTABanner() {
  return (
    <section className="py-14 md:py-24 max-w-7xl mx-auto px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative bg-primary rounded-3xl sm:rounded-[2.5rem] md:rounded-[3rem] px-6 py-12 sm:p-12 md:p-20 overflow-hidden editorial-shadow text-center"
      >
        {/* Decorative shapes */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 -skew-x-12 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-white/5 rounded-full -translate-x-1/4 translate-y-1/4" />

        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-4xl md:text-6xl font-black text-white mb-4 sm:mb-6 tracking-tighter leading-tight font-display">
            Siap Berkolaborasi Bersama Kami?
          </h2>
          <p className="text-white/85 text-sm sm:text-base md:text-lg mb-8 sm:mb-10 leading-relaxed">
            Jangan biarkan potensimu berhenti di sini. Terhubung dengan ratusan
            developer dan pegiat teknologi Madura dalam ruang diskusi terbuka.
          </p>
          <Link
            to="/telegram"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 sm:gap-3 bg-background text-foreground px-6 sm:px-12 py-4 sm:py-5 rounded-xl sm:rounded-2xl font-black text-base sm:text-xl hover:bg-background/90 transition-all active:scale-95 shadow-xl"
          >
            <Send className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
            <span>Gabung Diskusi Telegram</span>
          </Link>
          <p className="mt-5 sm:mt-6 text-white/70 font-label text-[11px] sm:text-xs uppercase tracking-widest">
            Free Forever • No Gatekeeping
          </p>
        </div>
      </motion.div>
    </section>
  );
}
