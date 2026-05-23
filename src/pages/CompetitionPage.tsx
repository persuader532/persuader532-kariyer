import { motion } from 'motion/react';
import { Trophy, ArrowRight, Zap, Target, Star, BrainCircuit } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CompetitionPage() {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-20">
      <div className="text-center mb-16 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[var(--color-warning)]/20 rounded-full blur-[100px] pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-[var(--color-warning)]/10 border border-[var(--color-warning)]/30 mb-8 shadow-[0_0_30px_rgba(251,188,5,0.2)]"
        >
          <Trophy className="w-10 h-10 text-[var(--color-warning)]" />
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-mono font-bold tracking-tighter text-white uppercase mb-6"
        >
          Konsept<span className="text-[var(--color-warning)] neon-text-yellow">Projeler</span> <br className="md:hidden" />Büyük Ödülü
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed"
        >
          Yarışmaya katıl, sadece büyük ödülleri kazanmakla kalma; tasarımın yapay zeka tarafından analiz edilerek portfolyona eklensin ve global ofislerle eşleş!
        </motion.p>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24"
      >
        <motion.div variants={item} className="neo-box p-8 border border-white/5 relative overflow-hidden flex flex-col items-center text-center mt-8 md:mt-12 order-2 md:order-1">
          <div className="w-16 h-16 rounded-full bg-slate-300/10 border border-slate-300/30 flex items-center justify-center mb-6">
            <span className="text-2xl font-bold text-slate-300">2.</span>
          </div>
          <h3 className="text-3xl font-mono font-bold text-slate-300 mb-2">$5,000</h3>
          <p className="text-sm font-mono text-zinc-500 uppercase tracking-widest mb-6">Büyük Ödül</p>
          <p className="text-xs text-zinc-400">+ Doğrudan Mülakat Hakkı</p>
        </motion.div>

        <motion.div variants={item} className="neo-box p-10 border border-[var(--color-warning)]/30 relative overflow-hidden flex flex-col items-center text-center order-1 md:order-2 transform md:-translate-y-8 shadow-[0_0_40px_rgba(251,188,5,0.15)]">
          <div className="absolute top-0 right-0 w-full h-32 bg-[var(--color-warning)]/10 blur-2xl pointer-events-none" />
          <div className="w-20 h-20 rounded-full bg-[var(--color-warning)]/20 border border-[var(--color-warning)]/50 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(251,188,5,0.4)]">
            <Trophy className="w-8 h-8 text-[var(--color-warning)]" />
          </div>
          <h3 className="text-5xl font-mono font-bold text-[var(--color-warning)] neon-text-yellow mb-2">$10,000</h3>
          <p className="text-sm font-mono text-[var(--color-warning)] uppercase tracking-widest mb-8">Şampiyon</p>
           <ul className="space-y-3 text-sm text-zinc-300 text-left w-full border-t border-white/10 pt-6">
             <li className="flex items-center gap-2"><Star className="w-4 h-4 text-[var(--color-warning)]"/> Master Kütüphane Etiketi</li>
             <li className="flex items-center gap-2"><Star className="w-4 h-4 text-[var(--color-warning)]"/> VIP Ofis Tanıtımları</li>
             <li className="flex items-center gap-2"><Star className="w-4 h-4 text-[var(--color-warning)]"/> KonseptProjeler Kariyer Desteği</li>
           </ul>
        </motion.div>

        <motion.div variants={item} className="neo-box p-8 border border-white/5 relative overflow-hidden flex flex-col items-center text-center mt-8 md:mt-12 order-3">
          <div className="w-16 h-16 rounded-full bg-[#CD7F32]/10 border border-[#CD7F32]/30 flex items-center justify-center mb-6">
            <span className="text-2xl font-bold text-[#CD7F32]">3.</span>
          </div>
          <h3 className="text-3xl font-mono font-bold text-[#CD7F32] mb-2">$2,500</h3>
          <p className="text-sm font-mono text-zinc-500 uppercase tracking-widest mb-6">Mansiyon</p>
          <p className="text-xs text-zinc-400">+ Kütüphane Öne Çıkarılması</p>
        </motion.div>
      </motion.div>

      {/* Strategic Integration */}
      <div className="neo-box p-8 md:p-12 border-l-4 border-l-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none translate-x-32 -translate-y-32" />
        
        <div className="flex flex-col md:flex-row gap-12 items-center relative z-10">
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-primary/10 border border-primary/20 text-xs font-mono font-bold text-primary mb-2">
              <BrainCircuit className="w-4 h-4" /> YAPAY ZEKA DEĞERLENDİRMESİ
            </div>
            <h2 className="text-3xl font-mono font-bold text-white uppercase tracking-wider">Kaybedeni Olmayan Sistem</h2>
            <p className="text-zinc-400 leading-relaxed font-light">
              Yarışmaya gönderdiğiniz tasarım dosyanız sadece jüri tarafından değil, <strong className="text-white">MimariKariyer AI Algoritması</strong> tarafından da taranır. 
              Tasarım diliniz, sürdürülebilirlik vizyonunuz ve teknik kaliteniz puanlanarak otomatik olarak Standart Proje Kütüphanesine eklenir. 
              Dereceye giremesez bile, eseriniz sizi büyük mimarlık ofisleri ile eşleştiren anahtar haline gelir.
            </p>
            
            <div className="pt-6 flex flex-col sm:flex-row gap-4">
              <Link to="/onboarding" className="neo-btn bg-white/5 text-white hover:bg-white hover:text-black flex items-center justify-center gap-2 h-12 px-8 rounded-xl font-bold transition-all">
                Hemen Başvur <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/library" className="neo-box-inset flex items-center justify-center gap-2 h-12 px-8 rounded-xl text-zinc-400 font-bold hover:text-primary hover:border-primary/50 transition-all border border-white/5">
                Kütüphaneyi İncele
              </Link>
            </div>
          </div>
          
          <div className="w-full md:w-1/3 grid grid-cols-1 gap-4">
            <div className="neo-box-inset p-4 rounded-xl border border-white/5 flex items-start gap-4">
               <Target className="w-6 h-6 text-primary mt-1" />
               <div>
                  <h4 className="text-white font-bold mb-1">Doğrudan Eşleşme</h4>
                  <p className="text-xs text-zinc-500">Ofisler filtreleyerek yeteneğinizi keşfeder.</p>
               </div>
            </div>
            <div className="neo-box-inset p-4 rounded-xl border border-white/5 flex items-start gap-4">
               <Zap className="w-6 h-6 text-[var(--color-warning)] mt-1" />
               <div>
                  <h4 className="text-white font-bold mb-1">Standart Portfolyo</h4>
                  <p className="text-xs text-zinc-500">Karmaşık CV'ler yerine ölçülebilir veri.</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
