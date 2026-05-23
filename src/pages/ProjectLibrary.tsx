import { useState } from 'react';
import { motion } from 'motion/react';
import { mockProjects } from '../data/mock';
import { Search, Filter, Leaf, ChevronDown, Check, Building2, Share2, Star } from 'lucide-react';
import { cn } from '../lib/utils';
import { toast } from 'sonner';

export default function ProjectLibrary() {
  const [activeScale, setActiveScale] = useState<string | null>(null);
  const [activeLevel, setActiveLevel] = useState<string | null>(null);
  
  const handleShare = (e: React.MouseEvent, title: string) => {
    e.stopPropagation();
    toast.success('Bağlantı kopyalandı!', {
      description: `${title} projesinin poya bağlantısı panoya kopyalandı.`
    });
  };

  const handleProfileView = (e: React.MouseEvent, name: string) => {
    e.stopPropagation();
    toast(`${name} profili yükleniyor...`, {
      description: 'KonseptProjeler veri tabanından metrikler çekiliyor.'
    });
  };

  // Basic filtering mock
  const filteredProjects = mockProjects.filter(p => {
    if (activeScale && p.scale !== activeScale) return false;
    if (activeLevel && p.level !== activeLevel) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      
      <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-8 neo-box p-6 border-b-4 border-b-primary">
        <div>
          <h1 className="text-2xl font-mono font-bold text-white uppercase tracking-wider">Proje Kütüphanesi</h1>
          <p className="text-zinc-400 font-mono text-sm mt-2">Mimar adaylarının ölçümlenmiş, filtrelenebilir standart portfolyoları.</p>
        </div>
        <div className="w-full lg:w-1/3 relative">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
           <input 
              type="text" 
              placeholder="Mimarlık Ofisleri Ne Arıyor? (Otel, Pasif Ev...)" 
              className="w-full pl-11 pr-4 h-14 neo-box-inset rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-primary border border-transparent focus:border-primary transition-all font-mono"
            />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Booking Style Filter Sidebar */}
        <div className="lg:col-span-1 space-y-6">
           <div className="neo-box p-6">
             <div className="flex items-center gap-2 font-mono font-bold text-white uppercase mb-6 pb-4 border-b border-white/5">
                <Filter className="w-4 h-4" /> Filtrele
             </div>
             
             <div className="space-y-6">
                
                {/* Scale Filter */}
                <div>
                  <h4 className="text-xs font-mono font-bold text-zinc-400 mb-3 uppercase tracking-widest">Ölçek Seçimi</h4>
                  <div className="space-y-2">
                    {["Küçük", "Orta", "Büyük", "Master Plan"].map(scale => (
                      <label key={scale} className="flex items-center gap-3 group cursor-pointer">
                        <div className={cn(
                          "w-5 h-5 rounded border flex items-center justify-center transition-all",
                          activeScale === scale ? "bg-primary border-primary" : "border-zinc-600 bg-white/5 group-hover:border-primary/50"
                        )}>
                          {activeScale === scale && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <span className="text-sm text-zinc-300 group-hover:text-white transition-colors">{scale} Ölçek</span>
                        <input type="checkbox" className="hidden" checked={activeScale === scale} onChange={() => setActiveScale(activeScale === scale ? null : scale)} />
                      </label>
                    ))}
                  </div>
                </div>

                {/* Level Filter */}
                <div>
                  <h4 className="text-xs font-mono font-bold text-zinc-400 mb-3 uppercase tracking-widest">Deneyim Seviyesi</h4>
                  <div className="space-y-2">
                    {["Öğrenci", "Junior", "Mid-Level", "Profesyonel"].map(level => (
                      <label key={level} className="flex items-center gap-3 group cursor-pointer">
                        <div className={cn(
                          "w-5 h-5 rounded border flex items-center justify-center transition-all",
                          activeLevel === level ? "bg-primary border-primary" : "border-zinc-600 bg-white/5 group-hover:border-primary/50"
                        )}>
                          {activeLevel === level && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <span className="text-sm text-zinc-300 group-hover:text-white transition-colors">{level}</span>
                        <input type="checkbox" className="hidden" checked={activeLevel === level} onChange={() => setActiveLevel(activeLevel === level ? null : level)} />
                      </label>
                    ))}
                  </div>
                </div>

                {/* Other standard booking-style filters */}
                 <div>
                  <h4 className="text-xs font-mono font-bold text-zinc-400 mb-3 uppercase tracking-widest">Sürdürülebilirlik Puanı</h4>
                  <div className="flex gap-2">
                     <button className="flex-1 py-2 neo-box-inset rounded text-xs font-mono text-zinc-400 hover:text-white border border-white/5">80+</button>
                     <button className="flex-1 py-2 neo-box-inset rounded text-xs font-mono border border-primary text-primary bg-primary/10">90+</button>
                  </div>
                </div>

             </div>
           </div>
        </div>

        {/* Project Grid */}
        <div className="lg:col-span-3">
          <div className="flex justify-between items-center mb-6">
             <div className="text-sm text-zinc-400 font-mono"><strong className="text-white">{filteredProjects.length}</strong> proje bulundu</div>
             <button className="flex items-center gap-2 text-xs font-mono text-zinc-300 hover:text-white neo-box-inset px-3 py-1.5 rounded">
               Sırala: Önerilenler <ChevronDown className="w-3 h-3" />
             </button>
          </div>

          <div className="space-y-6">
            {filteredProjects.map((project, idx) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={cn(
                  "neo-box p-4 md:p-6 group flex flex-col md:flex-row gap-6 relative overflow-hidden transition-all hover:shadow-[0_0_30px_rgba(0,0,0,0.5)] cursor-pointer",
                  project.featured ? "border-[var(--color-warning)]/30" : ""
                )}
              >
                {project.featured && (
                   <div className="absolute top-4 left-4 z-20 bg-[var(--color-warning)] text-black text-[10px] font-mono font-bold uppercase py-1 px-3 rounded shadow-[0_0_10px_rgba(251,188,5,0.5)] inline-flex items-center gap-1">
                      <Star className="w-3 h-3 fill-black" /> Ödüllü Proje
                   </div>
                )}
                
                {/* Img Ctn */}
                <div className="w-full md:w-64 aspect-video md:aspect-[4/3] rounded-xl overflow-hidden relative border border-white/10 flex-shrink-0">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 flex gap-2">
                     {project.software.slice(0,2).map(sw => (
                       <span key={sw} className="text-[9px] font-mono font-bold bg-white/20 backdrop-blur-md px-2 py-1 rounded text-white">{sw}</span>
                     ))}
                  </div>
                </div>

                {/* Details Ctn */}
                <div className="flex-1 flex flex-col justify-between">
                   <div className="flex justify-between items-start">
                     <div>
                       <div className="flex items-center gap-2 mb-2">
                         <span className="text-[10px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20">{project.discipline}</span>
                         <span className="text-[10px] font-mono text-zinc-400 bg-white/5 px-2 py-0.5 rounded border border-white/5">{project.scale} Ölçek</span>
                       </div>
                       <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors mb-2">{project.title}</h3>
                     </div>
                     <div className="flex flex-col items-end">
                       <div className="flex items-center gap-2 bg-[var(--color-success)]/10 px-3 py-1.5 rounded-lg border border-[var(--color-success)]/30">
                          <Leaf className="w-4 h-4 text-[var(--color-success)]" />
                          <span className="text-[var(--color-success)] font-mono font-bold">{project.sustainabilityScore} Puan</span>
                       </div>
                       <span className="text-[10px] font-mono text-zinc-500 mt-1 uppercase tracking-widest">Sürdürülebilirlik</span>
                     </div>
                   </div>

                   <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-4">
                     <div className="flex items-center gap-3">
                       <img src={project.avatar} alt={project.architectName} className="w-10 h-10 rounded-full border border-white/10" />
                       <div>
                         <div className="text-sm font-bold text-white flex items-center gap-2">
                           {project.architectName} 
                           <span className="text-[10px] font-mono text-zinc-500 font-normal py-0.5 px-2 rounded-full border border-white/10 bg-white/5">{project.level}</span>
                         </div>
                         <div className="text-xs text-zinc-400 flex items-center gap-1 mt-0.5"><Building2 className="w-3 h-3"/> Müsait: Tam Zamanlı</div>
                       </div>
                     </div>
                     
                     <div className="flex gap-2">
                       <button onClick={(e) => handleShare(e, project.title)} className="w-10 h-10 neo-box-inset rounded-lg flex items-center justify-center hover:bg-white/5 transition-colors border border-white/5"><Share2 className="w-4 h-4 text-zinc-400"/></button>
                       <button onClick={(e) => handleProfileView(e, project.architectName)} className="px-5 h-10 neo-btn text-primary font-bold text-sm rounded-lg hover:text-white transition-all border border-white/5">Profili İncele</button>
                     </div>
                   </div>
                </div>

              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
