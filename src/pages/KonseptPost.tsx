import { motion } from 'motion/react';
import { Send, Zap, BrainCircuit, Hash, CheckCircle2, Link as LinkIcon, Briefcase } from 'lucide-react';
import { mockCandidates, mockProjects } from '../data/mock';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

export default function KonseptPost() {
  const posts = [
    {
      id: 1,
      tag: "NewsStudent",
      candidate: mockCandidates[0],
      project: mockProjects[1], // Öğrenci projesi
      description: "Yeni nesil ekolojik tasarım vizyonuyla öne çıkan, analitik zekası ve stres yönetimi AI mülakatından tam not almış öğrenci yeteneklerimiz yayında! Sürdürülebilirlik skoru yüksek projeleri ofisinizin ruhuna taze kan getirecek.",
      matchingFirms: 12,
      time: "2 saat önce"
    },
    {
      id: 2,
      tag: "NewsJunior",
      candidate: mockCandidates[0], // Using same candidate for visual mapping, typically would be a junior
      project: mockProjects[0], 
      description: "Büyük ölçekli ticari projelerde hızlı inisiyatif alabilen, Lumion ve Revit master'ı Junior tasarımcılar KonseptPost algoritması ile radara takıldı. Hiyerarşiye saygılı ama sorumluluk almaktan çekinmeyen profiller gönderime hazır.",
      matchingFirms: 8,
      time: "5 saat önce"
    },
    {
      id: 3,
      tag: "NewsTalent",
      candidate: mockCandidates[0],
      project: mockProjects[2], 
      description: "Yarışmamızda dereceye girerek yetkinliğini kanıtlayan, özel tasarımlar arayan ofisler için VIP yetenek grubu. Şampiyon kadrodan Masterplan seviyesi parametrik tasarım starları eşleşmeye başladı.",
      matchingFirms: 24,
      time: "1 gün önce"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 neo-box p-8 border-t-4 border-t-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none translate-x-32 -translate-y-32" />
        
        <div className="relative z-10 w-full">
          <div className="flex items-center gap-3 mb-2">
             <div className="w-10 h-10 neo-box-inset rounded-lg flex items-center justify-center border border-primary/20 shadow-[0_0_15px_rgba(66,133,244,0.2)]">
               <Send className="w-5 h-5 text-primary neon-text-blue" />
             </div>
             <h1 className="text-3xl font-mono font-bold text-white uppercase tracking-widest">KonseptPost <span className="text-primary neon-text-blue">AI</span></h1>
          </div>
          <p className="text-zinc-400 font-mono text-sm mt-4 lg:w-2/3 leading-relaxed">
            Hedefli Gönderi Modülü. KonseptProjeler algoritması; kütüphane verilerini, case study puanlarını ve mülakat analizlerini harmanlayarak ofislere sürekli olarak en uygun adayları mikro etiketlerle otomatik gönderir.
          </p>
        </div>
      </div>

      {/* VIP TARGETED PLACEMENT BANNER */}
      <div className="mb-12 neo-box bg-gradient-to-r from-primary/10 via-background to-[var(--color-success)]/10 border-l-4 border-l-[var(--color-success)] p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Send className="w-32 h-32 text-[var(--color-success)]" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 bg-[var(--color-success)]/10 decoration-none text-[var(--color-success)] text-xs font-mono font-bold px-3 py-1 rounded-full border border-[var(--color-success)]/20 uppercase tracking-widest">
              ⚡ BİZZAT HEDEFLİ GÖNDERİM VE YERLEŞTİRME PROGRAMI
            </span>
            <h2 className="text-2xl font-mono font-bold text-white tracking-tight uppercase">
              PROFİLİNİ <span className="text-[var(--color-success)] neon-text-green">%100</span> DOLDUR, DOĞRUDAN OFİSLERE UÇ!
            </h2>
            <p className="text-zinc-300 font-light text-sm max-w-3xl leading-relaxed">
              KonseptPost sistemi üzerinden tasarım ve mimarlık ofislerine sürekli ve seçkin aday gönderimleri sağlıyoruz. <span className="text-white font-medium">Profilini %100 tamamlayan</span> ve ortalaması <span className="text-[var(--color-success)] neon-text-green font-mono font-bold">%70</span> üzerinde olan adaylarımızı <span className="text-primary font-bold">bizzat hedefli şekilde sunuyoruz ve bizzat biz yerleştiriyoruz.</span>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full md:w-auto">
            <div className="neo-box-inset p-3 rounded-lg border border-white/5 flex flex-col items-center justify-center text-center px-6 bg-black/40">
              <span className="text-xs font-mono text-zinc-500 uppercase">Gereksinim 1</span>
              <span className="text-xl font-mono font-bold text-[var(--color-success)] neon-text-green">%100 Doluluk</span>
            </div>
            <div className="neo-box-inset p-3 rounded-lg border border-white/5 flex flex-col items-center justify-center text-center px-6 bg-black/40">
              <span className="text-xs font-mono text-zinc-500 uppercase">Gereksinim 2</span>
              <span className="text-xl font-mono font-bold text-primary neon-text-blue">%70+ Başarı</span>
            </div>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-xs text-zinc-400 font-mono italic">
            * Kampanyalı ve doğrudan yerleşim hakkı kazanmak için giriş yaptıktan sonra portföy, yetenek süzgeci ve tüm profil adımlarını tamamlayın.
          </p>
          <Link to="/firm" className="neo-btn px-6 py-2 bg-primary text-black hover:text-white hover:bg-primary/20 text-xs font-bold font-mono uppercase tracking-wider rounded transition-all">
            Hemen Profilini Doldur →
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Main Feed */}
        <div className="md:col-span-8 space-y-8">
          {posts.map((post, idx) => (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="neo-box p-0 overflow-hidden border border-white/5"
            >
              <div className="p-6 border-b border-white/5 flex items-start justify-between">
                 <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex flex-col items-center justify-center text-primary font-mono font-bold shadow-[0_0_15px_rgba(66,133,244,0.2)]">
                      <Hash className="w-5 h-5"/>
                    </div>
                    <div>
                       <h2 className="text-xl font-bold font-mono text-white mb-1 uppercase tracking-wider">{post.tag}</h2>
                       <p className="text-xs font-mono text-zinc-500">{post.time} • AI Hedefleme <Zap className="w-3 h-3 inline text-[var(--color-warning)]" /></p>
                    </div>
                 </div>
                 <button className="neo-btn h-9 px-4 rounded font-bold text-xs font-mono text-zinc-300 border border-white/5 hover:text-white transition-all flex items-center gap-2">
                   <Briefcase className="w-3 h-3" /> Eşleşen {post.matchingFirms} Ofise Gönderildi
                 </button>
              </div>

              <div className="p-6">
                <p className="text-zinc-300 font-light leading-relaxed mb-6">
                  {post.description}
                </p>

                <div className="neo-box-inset p-4 rounded-xl border border-white/5 flex flex-col sm:flex-row gap-6">
                   <div className="w-full sm:w-1/3 aspect-[4/3] rounded-lg overflow-hidden border border-white/10 relative">
                      <img src={post.project.image} alt="Project" className="w-full h-full object-cover" />
                      <div className="absolute top-2 left-2 bg-black/60 backdrop-blur text-[10px] font-mono text-white px-2 py-0.5 rounded border border-white/20">
                        {post.project.title}
                      </div>
                   </div>
                   
                   <div className="flex-1 flex flex-col justify-between">
                     <div>
                       <div className="flex justify-between items-start mb-2">
                          <h4 className="font-bold text-white flex items-center gap-2">
                             <img src={post.candidate.avatar} className="w-6 h-6 rounded-full grayscale border border-white/10" />
                             {post.candidate.name}
                          </h4>
                          <span className="text-[10px] font-mono font-bold text-[var(--color-success)] bg-[var(--color-success)]/10 px-2 py-1 rounded border border-[var(--color-success)]/20">
                            %85+ UYUM SKORU KÜMESİ
                          </span>
                       </div>
                       <p className="text-xs text-zinc-500 font-mono mb-4">{post.candidate.tests?.characterProfile} | IQ Score: {post.candidate.tests?.iqScore}</p>
                     </div>

                     <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                           <BrainCircuit className="w-3.5 h-3.5 text-primary" /> Case Study: Çok Başarılı
                        </div>
                        <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                           <CheckCircle2 className="w-3.5 h-3.5 text-[var(--color-warning)]" /> Kullanılan Filtreler: {post.project.sustainabilityScore}+ Eco
                        </div>
                     </div>
                   </div>
                </div>
              </div>

              <div className="bg-black/20 p-4 border-t border-white/5 flex justify-between items-center px-6">
                 <div className="text-[11px] font-mono text-zinc-500 flex items-center gap-2">
                    <LinkIcon className="w-3.5 h-3.5" /> KonseptPost algoritması mimarın profilini ofislere iletti
                 </div>
                 <Link to="/firm" className="text-[11px] font-mono font-bold text-primary hover:text-white transition-colors uppercase tracking-widest">
                   Havuzu İncele →
                 </Link>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Sidebar Info */}
        <div className="md:col-span-4 space-y-6">
           <div className="neo-box p-6 border border-white/5 relative overflow-hidden">
             <div className="absolute -top-4 -right-4 w-24 h-24 bg-[var(--color-success)]/10 blur-2xl rounded-full" />
             <h3 className="font-mono font-bold text-white mb-4 flex items-center gap-2 uppercase tracking-wide">
               <Zap className="w-4 h-4 text-[var(--color-success)]" /> Canlı İstatistikler
             </h3>
             <ul className="space-y-4">
               <li className="flex justify-between items-center text-sm">
                 <span className="text-zinc-400">Gönderilen Aday</span>
                 <span className="font-mono font-bold text-white">1,482</span>
               </li>
               <li className="flex justify-between items-center text-sm">
                 <span className="text-zinc-400">Ofis İncelemesi</span>
                 <span className="font-mono font-bold text-white">8,340</span>
               </li>
               <li className="flex justify-between items-center text-sm">
                 <span className="text-zinc-400">Gerçekleşen Mülakat</span>
                 <span className="font-mono font-bold text-[var(--color-success)] neon-text-green">245</span>
               </li>
             </ul>
           </div>

           <div className="neo-box p-6 border border-primary/30 relative overflow-hidden bg-primary/5">
             <h3 className="font-mono font-bold text-white mb-2 uppercase tracking-wide">
               Sistem Nasıl Gönderir?
             </h3>
             <p className="text-xs text-zinc-400 font-light leading-relaxed mb-4">
               Firmalar, aradıkları adayın profiline göre KonseptPost etiketlerine abone olur. Aradığı kültür ve portfolyoya uyan bir aday sisteme girdiğinde, KonseptPost AI direkt olarak firmaya sunum yapar.
             </p>
             <div className="flex flex-wrap gap-2">
               {["#NewsStudent", "#NewsJunior", "#NewsTalent", "#NewsExpert"].map(tag => (
                 <span key={tag} className="text-[10px] font-mono text-zinc-300 bg-white/5 border border-white/10 px-2 py-1 rounded">
                   {tag}
                 </span>
               ))}
             </div>
           </div>
        </div>

      </div>
    </div>
  );
}
