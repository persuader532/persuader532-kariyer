import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Activity, Network, PlayCircle, Trophy, Library } from 'lucide-react';

export default function LandingPage() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="flex flex-col items-center pb-24">
      
      {/* Hero Section */}
      <section className="w-full max-w-7xl py-16 md:py-24 flex flex-col items-center text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] aspect-square bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
        
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="mb-8"
        >
          <div className="inline-flex items-center gap-4 bg-[var(--color-warning)]/10 border border-[var(--color-warning)]/30 rounded-full px-6 py-2 shadow-[0_0_20px_rgba(251,188,5,0.2)]">
            <Trophy className="w-5 h-5 text-[var(--color-warning)] animate-pulse" />
            <span className="text-[var(--color-warning)] font-mono font-bold text-sm tracking-widest uppercase">KonseptProjeler.com 17.500$ Büyük Ödüllü Yarışma Başladı!</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="neo-box-inset font-mono inline-flex items-center gap-3 px-4 py-2 rounded-full text-xs md:text-sm font-bold mb-8 border border-white/5"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-[pulse_1.5s_infinite]" style={{ boxShadow: '0 0 10px var(--color-primary)' }} />
          <span className="text-zinc-400 uppercase tracking-widest"><strong className="text-white relative z-10">KonseptProjeler</strong> Ekosistemi Açık</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-8xl font-mono font-bold tracking-tighter text-foreground max-w-5xl leading-tight"
        >
          MİMARLIĞIN
          <br/>
          <span className="text-primary neon-text-blue">YENİ FREKANSI.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 text-xl text-zinc-400 max-w-2xl font-light leading-relaxed"
        >
          <strong>KonseptProjeler.com</strong> güvencesiyle; yarışmalara katılın, portfolyonuzu kütüphaneye ekleyin ve AI ile ofis kültürleriyle <strong>kusursuz</strong> eşleşin.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-14 flex flex-wrap justify-center gap-6 w-full z-10"
        >
          <Link to="/competition" className="neo-btn bg-[var(--color-warning)]/10 text-[var(--color-warning)] border-[var(--color-warning)] border hover:bg-[var(--color-warning)] hover:text-black flex items-center justify-center gap-3 h-14 px-8 rounded-xl font-bold transition-all text-lg shadow-[0_0_15px_rgba(251,188,5,0.2)]">
            <Trophy className="w-5 h-5" /> Yarışmaya Katıl
          </Link>
          <Link to="/library" className="neo-btn flex items-center justify-center gap-3 h-14 px-8 rounded-xl text-primary font-bold hover:text-white hover:neon-border-blue transition-all text-lg">
            <Library className="w-5 h-5" /> Proje Kütüphanesi
          </Link>
          <Link to="/konseptpost" className="neo-box-inset border border-white/5 flex items-center justify-center gap-2 h-14 px-8 rounded-xl text-zinc-400 font-bold hover:text-white transition-all text-lg">
            KonseptPost Modülü <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </section>

      {/* KP Integration Ecosystem Grid */}
      <section className="w-full max-w-7xl py-24 z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-mono font-bold tracking-widest mb-6 text-white uppercase">KonseptProjeler Ekosistemi</h2>
          <div className="w-24 h-1 bg-[var(--color-warning)] mx-auto rounded-full shadow-[0_0_15px_rgba(251,188,5,0.5)]" />
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
           <motion.div variants={item} className="neo-box p-8 flex flex-col gap-6 border border-white/5 hover:border-[var(--color-warning)]/30 transition-colors">
            <div className="w-14 h-14 rounded-2xl neo-box-inset flex items-center justify-center text-[var(--color-warning)] border border-[var(--color-warning)]/20 shadow-[0_0_15px_rgba(251,188,5,0.1)]">
              <Trophy className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-mono font-bold text-white uppercase tracking-wide">Ödüllü Yarışmalar</h3>
            <p className="text-sm text-zinc-400 leading-relaxed font-light">Toplam 17.500$ ödüllü konsept yarışmalarla farkınızı ortaya koyun. Dereceye giremeseniz bile portfolyonuz değer kazanır.</p>
          </motion.div>

          <motion.div variants={item} className="neo-box p-8 flex flex-col gap-6 border border-white/5 hover:border-primary/30 transition-colors">
            <div className="w-14 h-14 rounded-2xl neo-box-inset flex items-center justify-center text-primary border border-primary/20 shadow-[0_0_15px_rgba(66,133,244,0.1)]">
              <Library className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-mono font-bold text-white uppercase tracking-wide">Filtrelenebilir Kütüphane</h3>
            <p className="text-sm text-zinc-400 leading-relaxed font-light">Tüm projeleriniz standardize edilir. Disiplin, ölçek ve lokasyon bazında ofisler tarafından booking.com vizyonuyla filtrelenerek incelenir.</p>
          </motion.div>
          
          <motion.div variants={item} className="neo-box p-8 flex flex-col gap-6 border border-white/5 hover:border-[var(--color-danger)]/30 transition-colors">
            <div className="w-14 h-14 rounded-2xl neo-box-inset flex items-center justify-center text-[var(--color-danger)] neon-text-red border border-[var(--color-danger)]/20 shadow-[0_0_15px_rgba(234,67,53,0.1)]">
              <PlayCircle className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-mono font-bold text-white uppercase tracking-wide">Case & AI Mülakat</h3>
            <p className="text-sm text-zinc-400 leading-relaxed font-light">
              Yarışma eseri ve portfolyonuz üzerinden AI tabanlı testler uygulanır. Stres yönetimi ve teknik bilginiz dijital asistanla mülakatta ölçülür.
            </p>
          </motion.div>

          <motion.div variants={item} className="neo-box p-8 flex flex-col gap-6 border border-white/5 hover:border-[var(--color-success)]/30 transition-colors">
            <div className="w-14 h-14 rounded-2xl neo-box-inset flex items-center justify-center text-[var(--color-success)] neon-text-green border border-[var(--color-success)]/20 shadow-[0_0_15px_rgba(52,168,83,0.1)]">
              <Network className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-mono font-bold text-white uppercase tracking-wide">Kariyer Eşleşmesi</h3>
            <p className="text-sm text-zinc-400 leading-relaxed font-light">
              Analiz edilen tüm performansınız, ofislerin çalışma biçimi ve kültürel kodlarıyla eşleşerek doğrudan size uygun iş fırsatları yaratır.
            </p>
          </motion.div>
        </motion.div>
      </section>

    </div>
  );
}
