import { useState } from 'react';
import { motion } from 'motion/react';
import { mockCandidates, mockMatches, mockFirms } from '../data/mock';
import { CheckCircle2, Zap, Star, MessageSquare, PlayCircle, Mic, Camera, Send } from 'lucide-react';
import { cn } from '../lib/utils';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';

export default function CandidateDashboard() {
  const candidate = mockCandidates[0];
  const matches = mockMatches.filter(m => m.candidateId === candidate.id).sort((a,b) => b.overallFit - a.overallFit);
  
  const [interviewState, setInterviewState] = useState<'idle' | 'started' | 'completed'>('idle');
  const [messagesSent, setMessagesSent] = useState<string[]>([]);

  const handleSendMessage = (firmId: string, firmName: string) => {
    setMessagesSent([...messagesSent, firmId]);
    toast.success(`${firmName} ile iletişime geçildi!`, {
      description: 'Ofis profilinizi inceleyecek ve size dönüş yapacaktır.'
    });
  };

  const completeInterview = () => {
     setInterviewState('completed');
     toast.success('AI Mülakatı başarıyla tamamlandı.', {
       description: 'Profiliniz artık ofislerle eşleşme ve iletişim için aktif.'
     });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* KONSEPTPOST VIP PLACEMENT & PROFILE COMPLETION HEADER */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 neo-box bg-gradient-to-r from-primary/10 via-background to-[var(--color-success)]/10 border-l-4 border-l-primary p-6 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
          <Send className="w-48 h-48 text-primary" />
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 bg-primary/15 text-primary text-xs font-mono font-bold px-2.5 py-1 rounded-full border border-primary/20 uppercase tracking-widest">
                🚀 VIP Hedefli Yerleştirme Programı
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[var(--color-success)]/15 text-[var(--color-success)] text-xs font-mono font-bold px-2.5 py-1 rounded-full border border-[var(--color-success)]/20 uppercase tracking-widest">
                Aktif Süreç
              </span>
            </div>
            
            <h2 className="text-xl md:text-2xl font-mono font-bold text-white tracking-tight uppercase">
              BİZ BİZZAT HEDEFLİ GÖNDERİM YAPIYORUZ VE BİZZAT BİZ YERLEŞTİRİYORUZ!
            </h2>
            <p className="text-zinc-300 font-light text-sm max-w-4xl leading-relaxed">
              KonseptPost algoritmamız ve profesyonel ağımızla, şartları tamamlayan adaylarımızın portfolyolarını doğrudan vizyoner mimarlık ofislerine iletiyoruz. Bu hakka sahip olmak için tek yapman gereken <span className="text-white font-semibold">Profilini %100 doldurmak</span> ve <span className="text-[var(--color-success)] font-mono font-bold font-semibold">%70 başarı barajını</span> aşmak.
            </p>
          </div>

          {/* Progress Widget with quick complete trigger */}
          <div className="neo-box-inset p-4 rounded-xl border border-white/5 bg-black/40 w-full md:w-80 shrink-0 space-y-3">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-zinc-500 uppercase">PROFiL DOLULUK ORANI</span>
              <span className="text-[var(--color-warning)] font-bold">%85</span>
            </div>
            <div className="w-full h-2 neo-box-inset rounded-full overflow-hidden bg-white/5">
              <div className="h-full bg-gradient-to-r from-primary to-[var(--color-success)] shadow-[0_0_10px_rgba(66,133,244,0.8)]" style={{ width: '85%' }} />
            </div>
            <div className="flex justify-between items-center text-[11px] font-mono text-zinc-400">
              <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-[var(--color-success)]" /> %70+ Başarı Skoru (Puanın: %92)</span>
            </div>
            <Link to="/assessment" className="w-full h-8 flex items-center justify-center neo-btn bg-white/5 border border-white/10 hover:bg-white hover:text-black transition-all rounded text-[11px] font-bold font-mono uppercase tracking-wider text-white">
              DETAYLI ANALİZ MODÜLÜ 🚀
            </Link>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <div className="lg:col-span-4 space-y-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="neo-box p-6 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-danger)]/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="flex items-center gap-3 mb-6 relative">
              <div className="w-10 h-10 neo-box-inset rounded-lg flex items-center justify-center border border-[var(--color-danger)]/20 shadow-[0_0_15px_rgba(234,67,53,0.2)]">
                <PlayCircle className="w-5 h-5 text-[var(--color-danger)] neon-text-red" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">AI Mülakat</h2>
                <div className="text-xs text-[var(--color-success)] neon-text-green font-mono">1. AŞAMA ONAYLANDI</div>
              </div>
            </div>

            {interviewState === 'started' ? (
              <div className="bg-black/50 rounded-xl overflow-hidden aspect-video border border-white/10 relative flex items-center justify-center">
                 <div className="absolute inset-0 flex items-center justify-center z-0">
                   <div className="w-24 h-24 bg-primary/20 rounded-full animate-pulse blur-xl" />
                 </div>
                 <div className="relative z-10 flex flex-col items-center">
                    <img src="https://i.pravatar.cc/150?img=47" className="w-16 h-16 rounded-full mb-4 border border-primary/50 shadow-[0_0_15px_rgba(66,133,244,0.4)] object-cover" alt="AI Agent" />
                    <div className="flex gap-2">
                      <div className="w-1.5 h-4 bg-[var(--color-success)] animate-[bounce_1s_infinite_100ms] rounded-full" />
                      <div className="w-1.5 h-6 bg-[var(--color-success)] animate-[bounce_1s_infinite_200ms] rounded-full" />
                      <div className="w-1.5 h-3 bg-[var(--color-success)] animate-[bounce_1s_infinite_300ms] rounded-full" />
                      <div className="w-1.5 h-5 bg-[var(--color-success)] animate-[bounce_1s_infinite_400ms] rounded-full" />
                    </div>
                    <span className="text-xs font-mono mt-3 text-zinc-400 uppercase tracking-widest">Sizi Dinliyor</span>
                 </div>
                 
                 <div className="absolute bottom-4 left-0 w-full flex flex-col items-center gap-4 z-20">
                    <div className="flex gap-4">
                      <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur flex items-center justify-center hover:bg-white/20 transition-all border border-white/10"><Mic className="w-4 h-4 text-white" /></button>
                      <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur flex items-center justify-center hover:bg-white/20 transition-all border border-white/10"><Camera className="w-4 h-4 text-white" /></button>
                    </div>
                    <button 
                       onClick={completeInterview}
                       className="px-6 py-2 bg-[var(--color-success)]/20 text-[var(--color-success)] border border-[var(--color-success)]/50 rounded-lg text-xs font-bold hover:bg-[var(--color-success)] hover:text-black transition-colors shadow-[0_0_15px_rgba(52,168,83,0.3)]">
                       Görüşmeyi Bitir
                    </button>
                 </div>
              </div>
            ) : interviewState === 'completed' ? (
              <div className="space-y-4 p-4 border border-[var(--color-success)]/30 bg-[var(--color-success)]/5 rounded-xl">
                 <div className="flex items-center gap-3 text-[var(--color-success)]">
                    <CheckCircle2 className="w-5 h-5"/>
                    <span className="font-bold font-mono text-sm uppercase tracking-widest">Mülakat Analizi Tamamlandı</span>
                 </div>
                 <p className="text-sm text-zinc-400 font-light leading-relaxed">
                   AI Asistanımız değerlendirmenizi tamamladı. Stres yönetiminiz ve iletişim yetenekleriniz çok olumlu değerlendirildi. Artık eşleştiğiniz ofislerle iletişime geçebilirsiniz.
                 </p>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-zinc-400 font-light leading-relaxed">
                  Anket ve Case Study değerlendirmeniz olumlu sonuçlandı. Mülakata hazır olduğunuzda AI asistanımızla ön görüşmeyi başlatabilirsiniz. Göz teması ve stres seviyeniz ölçümlenecektir.
                </p>
                <button 
                  onClick={() => setInterviewState('started')}
                  className="w-full neo-btn h-12 text-[var(--color-danger)] font-bold rounded-lg hover:text-white hover:neon-border-red transition-all flex items-center justify-center gap-2 mt-4"
                >
                  <PlayCircle className="w-5 h-5" /> Mülakatı Başlat
                </button>
              </div>
            )}
          </motion.div>

          {/* Profile Summary */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="neo-box p-6"
          >
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/5 line-clamp-1 truncate">
              <img src={candidate.avatar} alt="Profile" className="w-16 h-16 rounded-xl border border-white/10 object-cover" />
              <div>
                <h1 className="text-lg font-bold text-white">{candidate.name}</h1>
                <p className="text-xs text-zinc-500 font-mono mt-1">{candidate.preferences?.disciplines.join(", ")}</p>
              </div>
            </div>

            <div className="space-y-4 font-mono text-sm border-b border-white/5 pb-6">
              <div className="flex justify-between items-center">
                <span className="text-zinc-500">Karakter Modeli</span>
                <span className="text-[var(--color-warning)] neon-text-yellow font-bold">{candidate.tests?.characterProfile}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-zinc-500">Case Başarısı</span>
                <span className="text-[var(--color-success)] neon-text-green font-bold">%92 (Biyofilik)</span>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-4">Yetkinlik Skoru</h3>
              <div className="space-y-4">
                {candidate.skills?.software.map(skill => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-xs mb-2">
                      <span className="font-bold text-zinc-300">{skill.name}</span>
                      <span className="font-mono text-primary">{skill.score}%</span>
                    </div>
                    <div className="w-full h-1 neo-box-inset rounded-full overflow-hidden">
                      <div className="h-full bg-primary shadow-[0_0_10px_rgba(66,133,244,0.8)]" style={{ width: `${skill.score}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column - Matches */}
        <div className="lg:col-span-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-between mb-8"
          >
            <h2 className="text-2xl md:text-3xl font-mono font-bold text-white uppercase tracking-wider">Ofis Eşleşmeleri</h2>
            <div className="text-xs font-mono text-[var(--color-warning)] flex items-center gap-2 neo-box px-4 py-2 rounded-lg">
              <Zap className="w-4 h-4 neon-text-yellow" /> CANLI
            </div>
          </motion.div>

          <div className="space-y-6">
            {matches.map((match, idx) => {
              const firm = mockFirms.find(f => f.id === match.firmId)!;
              const isHighMatch = match.overallFit > 80;

              return (
                <motion.div 
                  key={match.firmId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + (idx * 0.1) }}
                  className={cn(
                    "neo-box p-6 hover:shadow-[0_0_30px_rgba(0,0,0,0.5)] transition-shadow relative overflow-hidden",
                    isHighMatch ? "border-[var(--color-success)]/30" : ""
                  )}
                >
                  {isHighMatch && (
                     <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-success)]/5 rounded-full -translate-y-32 translate-x-32 blur-3xl pointer-events-none" />
                  )}

                  <div className="flex flex-col sm:flex-row gap-8 relative">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <img src={firm.logo} alt={firm.name} className="w-14 h-14 rounded-xl border border-white/10 grayscale hover:grayscale-0 transition-all object-cover" />
                        <div>
                          <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            {firm.name}
                            {isHighMatch && <Star className="w-4 h-4 text-[var(--color-success)] fill-[var(--color-success)] neon-text-green" />}
                          </h3>
                          <p className="text-xs font-mono text-primary mt-1">{firm.lookingFor.disciplines.join(", ")}</p>
                        </div>
                      </div>
                      
                      <p className="text-sm text-zinc-400 mb-6 line-clamp-3 leading-relaxed">{firm.description}</p>
                      
                      <div className="flex flex-wrap gap-x-6 gap-y-3 mb-6">
                        <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 bg-white/5 px-2 py-1 rounded">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[var(--color-success)]" /> {firm.culture.workStyle}
                        </div>
                      </div>

                      <div className="space-y-3 mt-4 neo-box-inset p-4 rounded-xl border border-white/5">
                        <p className="text-xs font-mono font-bold text-[var(--color-warning)] mb-3 flex items-center gap-2"><Zap className="w-3.5 h-3.5"/> SİNERJİ ÖZETİ</p>
                        {match.insights.slice(0,2).map((insight, i) => (
                          <div key={i} className="text-sm flex items-start gap-3">
                            <div className="w-1.5 h-1.5 mt-1.5 rounded-full bg-primary shadow-[0_0_5px_#4285f4] flex-shrink-0" />
                            <span className="text-zinc-300 font-light leading-snug">{insight}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="w-full sm:w-56 flex flex-col items-center justify-center gap-6 border-l border-white/5 pl-0 sm:pl-8 pt-6 sm:pt-0">
                      <div className="text-center relative w-full">
                        {isHighMatch && <div className="absolute inset-0 bg-[var(--color-success)]/20 blur-xl rounded-full" />}
                        <div className={cn(
                           "text-5xl font-mono font-bold tracking-tighter relative z-10",
                           isHighMatch ? "text-[var(--color-success)] neon-text-green" : "text-white"
                        )}>
                          %{match.overallFit}
                        </div>
                        <div className="text-xs font-mono font-bold text-zinc-500 tracking-widest mt-2 uppercase">Uyum Skoru</div>
                      </div>

                      <div className="w-full space-y-3 mb-2 px-4">
                        <div className="flex justify-between text-[11px] font-mono text-zinc-500">
                          <span>KÜLTÜR</span>
                          <span className="text-zinc-300">{match.cultureFit}</span>
                        </div>
                        <div className="flex justify-between text-[11px] font-mono text-zinc-500">
                          <span>TEKNİK</span>
                          <span className="text-zinc-300">{match.skillFit}</span>
                        </div>
                      </div>

                      <div className="w-full">
                         <button 
                           onClick={() => handleSendMessage(firm.id, firm.name)}
                           disabled={interviewState !== 'completed' || messagesSent.includes(firm.id)}
                           className="w-full neo-btn py-3 text-primary rounded-xl text-sm font-bold border border-white/5 flex items-center justify-center gap-2 hover:text-white hover:neon-border-blue disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                         >
                           {messagesSent.includes(firm.id) ? (
                             <><CheckCircle2 className="w-4 h-4 text-[var(--color-success)]" /> İletildi</>
                           ) : (
                             <><MessageSquare className="w-4 h-4"/> İletişime Geç</>
                           )}
                         </button>
                         {interviewState !== 'completed' && <p className="text-[10px] text-zinc-600 text-center mt-3 font-mono">Önce AI mülakatını tamamlayın</p>}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </div>
  );
}
