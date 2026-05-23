import { useState } from 'react';
import { motion } from 'motion/react';
import { mockCandidates, mockMatches, mockFirms } from '../data/mock';
import { Search, SlidersHorizontal, Star, MessageSquare, Download, BrainCircuit, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { toast } from 'sonner';

export default function FirmDashboard() {
  const firm = mockFirms[0];
  const firmMatches = mockMatches.filter(m => m.firmId === firm.id).sort((a,b) => b.overallFit - a.overallFit);

  const [requested, setRequested] = useState<string[]>([]);
  const [downloading, setDownloading] = useState<string[]>([]);

  const handleRequest = (candidateId: string, name: string) => {
    setRequested([...requested, candidateId]);
    toast.success(`${name} ile görüşme talep edildi.`, {
      description: 'Aday paneline bildirim gönderildi.'
    });
  };

  const handleDownload = (candidateId: string) => {
    setDownloading([...downloading, candidateId]);
    toast('Dosyalar hazırlanıyor...', {
      description: 'Portfolyo ve raporlar indiriliyor.'
    });
    setTimeout(() => {
      setDownloading(prev => prev.filter(id => id !== candidateId));
      toast.success('İndirme tamamlandı.');
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10 neo-box p-6 border-l-4 border-l-primary">
        <div>
          <h1 className="text-2xl font-mono font-bold text-white uppercase tracking-wider">Aday Havuzu</h1>
          <p className="text-zinc-400 font-mono text-sm mt-2">{firm.name} kültürü ve gereksinimleri ile en yüksek eşleşmeler</p>
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Pozisyon, yetenek, isim..." 
              className="w-full pl-11 pr-4 h-12 neo-box-inset rounded-xl text-sm text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-primary border border-transparent focus:border-primary transition-all font-mono"
            />
          </div>
          <button className="h-12 px-5 neo-btn rounded-xl flex items-center gap-2 text-sm font-bold text-zinc-300 hover:text-white transition-all border border-white/5">
            <SlidersHorizontal className="w-4 h-4" /> Filtrele
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {firmMatches.map((match, idx) => {
          const candidate = mockCandidates.find(c => c.id === match.candidateId)!;
          const isHighMatch = match.overallFit > 85;

          return (
            <motion.div
              key={match.candidateId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={cn(
                "neo-box p-6 hover:shadow-[0_0_30px_rgba(0,0,0,0.6)] transition-all group flex flex-col relative overflow-hidden text-left",
                isHighMatch ? "border-[var(--color-success)]/30" : "border-white/5"
              )}
            >
              {isHighMatch && (
                <div className="absolute top-0 right-0 bg-[var(--color-success)] text-white text-[10px] font-mono font-bold uppercase tracking-widest px-4 py-1.5 rounded-bl-xl z-10 shadow-[0_0_15px_rgba(52,168,83,0.5)]">
                  KUSURSUZ UYUM
                </div>
              )}

              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img src={candidate.avatar} alt={candidate.name} className="w-14 h-14 rounded-full grayscale group-hover:grayscale-0 transition-all border border-white/10 object-cover" />
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-[var(--color-success)] rounded-full border-2 border-background shadow-[0_0_8px_rgba(52,168,83,0.8)]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white leading-tight">{candidate.name}</h3>
                    <div className="text-xs font-mono text-primary mt-1">{candidate.preferences?.workStyles[0]}</div>
                  </div>
                </div>
                <div className="text-right">
                   <div className={cn(
                       "text-3xl font-mono font-bold tracking-tighter",
                       isHighMatch ? "text-[var(--color-success)] neon-text-green" : "text-white"
                   )}>
                      %{match.overallFit}
                   </div>
                </div>
              </div>

              <div className="space-y-5 flex-1">
                <div>
                  <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-3">Teknik Vizyon</div>
                  <div className="flex flex-wrap gap-2">
                    {candidate.skills?.strengths.map(strength => (
                      <span key={strength} className="text-[10px] font-mono neo-box-inset text-zinc-300 px-3 py-1.5 border border-white/5 rounded">
                        {strength}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="neo-box-inset bg-black/20 rounded-xl p-4 border border-white/5 relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-[var(--color-warning)] shadow-[0_0_10px_#4285f4]" />
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-primary mb-2 pl-2">
                    <BrainCircuit className="w-4 h-4" /> AI MÜLAKAT ÖZETİ
                  </div>
                  <p className="text-xs font-light text-zinc-400 leading-relaxed line-clamp-3 pl-2">
                    "Aday stres testinde ve casestudy sunumunda soğukkanlı. Kurum kültürünüze uyum sağlayacak bağımsız inisiyatif alma potansiyeline sahip."
                  </p>
                </div>

                <div className="flex justify-between items-center text-[11px] font-mono text-zinc-500 pt-4 border-t border-white/5">
                  <div className="flex gap-5">
                    <span className="flex items-center gap-1.5"><Star className="w-3.5 h-3.5 text-[var(--color-warning)]" /> Uzmanlık: {candidate.tests?.expertiseScore}</span>
                    <span className="flex items-center gap-1.5"><BrainCircuit className="w-3.5 h-3.5 text-[var(--color-danger)]" /> IQ: {candidate.tests?.iqScore}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-6">
                <button 
                  onClick={() => handleDownload(candidate.id)}
                  disabled={downloading.includes(candidate.id)}
                  className="flex items-center justify-center gap-2 h-11 neo-btn rounded-xl text-xs font-bold text-zinc-300 hover:text-white hover:neon-border-blue transition-colors border border-white/5 disabled:opacity-50"
                >
                  <Download className="w-4 h-4" /> {downloading.includes(candidate.id) ? "İndiriliyor..." : "Dosyalar"}
                </button>
                <button 
                  onClick={() => handleRequest(candidate.id, candidate.name)}
                  disabled={requested.includes(candidate.id)}
                  className="flex items-center justify-center gap-2 h-11 neo-btn rounded-xl bg-primary/10 text-primary border border-primary/30 font-bold text-xs hover:bg-primary hover:text-white transition-colors shadow-[0_0_15px_rgba(66,133,244,0.2)] disabled:opacity-50 disabled:bg-transparent disabled:text-zinc-500 disabled:border-white/5 disabled:shadow-none"
                >
                  {requested.includes(candidate.id) ? (
                    <><CheckCircle2 className="w-4 h-4" /> Talep İletildi</>
                  ) : (
                    <><MessageSquare className="w-4 h-4" /> Görüşme Talep Et</>
                  )}
                </button>
              </div>

            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
