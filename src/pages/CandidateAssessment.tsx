import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BrainCircuit, ChevronRight, ChevronLeft, CheckCircle2, 
  Cpu, LayoutTemplate, Coffee, Heart, Target, AlertTriangle, Activity, Zap
} from 'lucide-react';
import { mockFirms } from '../data/mock';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Cell
} from 'recharts';

type AssessmentState = {
  software: Record<string, number>;
  projectTypes: Record<string, number>;
  workStyle: string;
  pace: string;
  ideal: string;
  stress: number;
  comfortZone: number;
};

const softwares = ["AutoCAD", "Revit", "Rhino", "SketchUp", "ArchiCAD", "Lumion"];
const projectTypes = ["Konut", "Ticari", "Kentsel Tasarım", "İç Mimari", "Restorasyon"];

export default function CandidateAssessment() {
  const [step, setStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [assessment, setAssessment] = useState<AssessmentState>({
    software: softwares.reduce((acc, s) => ({ ...acc, [s]: 0 }), {}),
    projectTypes: projectTypes.reduce((acc, p) => ({ ...acc, [p]: 0 }), {}),
    workStyle: '',
    pace: '',
    ideal: '',
    stress: 50,
    comfortZone: 50,
  });

  const updateSoftware = (name: string, value: number) => {
    setAssessment(prev => ({ ...prev, software: { ...prev.software, [name]: value } }));
  };

  const updateProjectType = (name: string, value: number) => {
    setAssessment(prev => ({ ...prev, projectTypes: { ...prev.projectTypes, [name]: value } }));
  };

  const submitAssessment = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setStep(5);
    }, 3000);
  };

  const renderStepIndicator = () => (
    <div className="flex justify-between items-center mb-8 relative">
       <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/10 -translate-y-1/2 z-0" />
       {[1, 2, 3, 4].map(i => (
         <div key={i} className={cn(
           "relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-mono text-sm border-2 transition-colors",
           step === i ? "bg-primary border-primary text-black font-bold shadow-[0_0_15px_rgba(66,133,244,0.5)]" : 
           step > i ? "bg-[var(--color-success)] border-[var(--color-success)] text-white" : 
           "bg-background border-white/20 text-zinc-500"
         )}>
           {step > i ? <CheckCircle2 className="w-5 h-5" /> : i}
         </div>
       ))}
    </div>
  );

  const radarData = Object.entries(assessment.software).map(([subject, A]) => ({
    subject,
    A: A * 25, // Scale 0-4 to 0-100
    fullMark: 100,
  }));

  const calculateMatches = () => {
    // Generate dummy match scores based on data
    return mockFirms.map(firm => {
      const matchScore = Math.floor(Math.random() * 30) + 70; // 70-99%
      return { ...firm, matchScore };
    }).sort((a, b) => b.matchScore - a.matchScore).slice(0, 3);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-mono font-bold text-white uppercase tracking-tight flex items-center justify-center gap-3">
          <BrainCircuit className="w-8 h-8 text-primary" />
          Kapsamlı Aday Analiz Modülü
        </h1>
        <p className="gap-2 mt-4 text-zinc-400 font-light max-w-2xl mx-auto">
          Teknik yetkinliklerinizi ve kişisel özelliklerinizi detaylı olarak test edin. KonseptPost algoritması, psikolojik profiliniz ve teknik donanımınızı ofislerin kültürü ile % bazında eşleştirecektir.
        </p>
      </div>

      {step < 5 && renderStepIndicator()}

      <div className="neo-box p-8 border-t-2 border-t-primary relative overflow-hidden min-h-[500px]">
        {isAnalyzing ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur z-50">
            <div className="w-32 h-32 relative mb-6">
               <div className="absolute inset-0 border-4 border-primary/20 rounded-full animate-spin" />
               <div className="absolute inset-0 border-4 border-transparent border-t-primary rounded-full animate-spin" style={{ animationDuration: '1s' }} />
               <BrainCircuit className="w-12 h-12 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
            </div>
            <h3 className="text-xl font-mono font-bold text-white uppercase tracking-widest mb-2">Algoritma Çalışıyor</h3>
            <p className="text-zinc-400 text-sm font-mono animate-pulse">Profiliniz 500+ ofis verisiyle kıyaslanıyor...</p>
          </div>
        ) : null}

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <div className="flex items-center gap-3 mb-6">
                <Cpu className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-bold text-white">Teknik Yetkinlikler (Yazılım)</h2>
              </div>
              <p className="text-zinc-400 text-sm mb-8">Kullandığınız yazılımları yetkinlik seviyenize göre (0-4) değerlendirin. (0: Hiç, 4: Uzman)</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {softwares.map(soft => (
                  <div key={soft} className="space-y-4 neo-box-inset p-4 rounded-xl border border-white/5 bg-black/20">
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-mono text-white">{soft}</span>
                      <span className="font-mono text-primary font-bold">{
                        ['Deneyimsiz', 'Başlangıç', 'Orta', 'İleri', 'Uzman'][assessment.software[soft]]
                      }</span>
                    </div>
                    <div className="flex gap-2">
                       {[0, 1, 2, 3, 4].map(level => (
                         <button 
                           key={level}
                           onClick={() => updateSoftware(soft, level)}
                           className={cn(
                             "flex-1 h-3 rounded-full transition-all",
                             assessment.software[soft] >= level ? "bg-primary shadow-[0_0_10px_rgba(66,133,244,0.4)]" : "bg-white/10 hover:bg-white/20"
                           )}
                         />
                       ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <div className="flex items-center gap-3 mb-6">
                <LayoutTemplate className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-bold text-white">Proje Deneyimleri</h2>
              </div>
              <p className="text-zinc-400 text-sm mb-8">Hangi proje tipolojilerinde ne kadar deneyiminiz var?</p>
              
              <div className="space-y-6">
                {projectTypes.map(type => (
                  <div key={type} className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-mono text-zinc-300">{type}</span>
                      <span className="font-mono text-zinc-500">{assessment.projectTypes[type] * 25}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" max="4" step="1"
                      value={assessment.projectTypes[type]}
                      onChange={(e) => updateProjectType(type, parseInt(e.target.value))}
                      className="w-full accent-primary h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <div className="flex items-center gap-3 mb-6">
                <Coffee className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-bold text-white">Çalışma Şekli & İdealler</h2>
              </div>
              
              <div className="space-y-8">
                <div className="space-y-3">
                  <label className="text-sm font-mono text-zinc-400 block uppercase">İdeal Çalışma Ortamı</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {['Tamamen Ofis', 'Hibrit (3+2)', 'Uzaktan Katılım', 'Serbest Zamanlı'].map(opt => (
                      <button 
                        key={opt}
                        onClick={() => setAssessment(prev => ({...prev, workStyle: opt}))}
                        className={cn(
                          "px-4 py-3 rounded-lg text-xs font-bold font-mono border transition-all",
                          assessment.workStyle === opt ? "bg-primary/20 text-primary border-primary" : "bg-transparent text-zinc-400 border-white/10 hover:border-white/30"
                        )}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-mono text-zinc-400 block uppercase">Tempo Tercihi</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button onClick={() => setAssessment(prev => ({...prev, pace: 'fast'}))} className={cn("p-4 rounded-xl border text-left", assessment.pace === 'fast' ? "border-primary bg-primary/10" : "border-white/10 hover:border-white/20")}>
                      <h4 className="text-white font-bold mb-1">Dinamik & Hızlı</h4>
                      <p className="text-xs text-zinc-400">Yoğun tempo, anlık kararlar, birden fazla projenin yürütülmesi.</p>
                    </button>
                    <button onClick={() => setAssessment(prev => ({...prev, pace: 'detail'}))} className={cn("p-4 rounded-xl border text-left", assessment.pace === 'detail' ? "border-primary bg-primary/10" : "border-white/10 hover:border-white/20")}>
                      <h4 className="text-white font-bold mb-1">Detaycı & Sistemli</h4>
                      <p className="text-xs text-zinc-400">Tek projeye odaklı, adım adım ve analiz ağırlıklı süreç.</p>
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-mono text-zinc-400 block uppercase">Mimari İdeal</label>
                  <select 
                    value={assessment.ideal}
                    onChange={(e) => setAssessment(prev => ({...prev, ideal: e.target.value}))}
                    className="w-full bg-background border border-white/10 rounded-xl p-4 text-white focus:border-primary outline-none"
                  >
                    <option value="" disabled>Seçiniz...</option>
                    <option value="Sürdürülebilirlik">Ekolojik & Sürdürülebilir Tasarım</option>
                    <option value="Parametrik">Parametrik & Hesaplamalı Mimarlık</option>
                    <option value="Bağlamsal">Bağlamsal & Yere Özgü Tasarım</option>
                    <option value="Ticari">Ticari Optimizasyon & Verim</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <div className="flex items-center gap-3 mb-6">
                <Heart className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-bold text-white">Psikolojik Profil & Stres Yönetimi</h2>
              </div>
              
              <div className="space-y-10 mt-8">
                <div className="space-y-6">
                   <div className="flex justify-between items-end">
                     <div>
                       <h3 className="text-white font-bold flex items-center gap-2"><Target className="w-4 h-4 text-[var(--color-warning)]" /> Deadline (Teslim) Baskısı</h3>
                       <p className="text-xs text-zinc-400 mt-1">Dar zamanlarda performansınız nasıl değişir?</p>
                     </div>
                   </div>
                   <div className="relative pt-6">
                     <span className="absolute top-0 left-0 text-xs font-mono text-zinc-500">Panik & Kalite Düşüşü</span>
                     <span className="absolute top-0 right-0 text-xs font-mono text-zinc-500">Adrenalin & Odaklanma</span>
                     <input 
                       type="range" min="0" max="100" 
                       value={assessment.stress}
                       onChange={(e) => setAssessment(prev => ({...prev, stress: parseInt(e.target.value)}))}
                       className="w-full accent-[var(--color-warning)] h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
                     />
                   </div>
                </div>

                <div className="space-y-6">
                   <div className="flex justify-between items-end">
                     <div>
                       <h3 className="text-white font-bold flex items-center gap-2"><Activity className="w-4 h-4 text-primary" /> Konfor Alanı</h3>
                       <p className="text-xs text-zinc-400 mt-1">Riskleri ve yenilikleri nasıl karşılarsınız?</p>
                     </div>
                   </div>
                   <div className="relative pt-6">
                     <span className="absolute top-0 left-0 text-xs font-mono text-zinc-500">Bilindik Süreçler</span>
                     <span className="absolute top-0 right-0 text-xs font-mono text-zinc-500">Bilinmeyene Atılma</span>
                     <input 
                       type="range" min="0" max="100" 
                       value={assessment.comfortZone}
                       onChange={(e) => setAssessment(prev => ({...prev, comfortZone: parseInt(e.target.value)}))}
                       className="w-full accent-primary h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
                     />
                   </div>
                </div>

                <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 flex gap-4 mt-8">
                  <AlertTriangle className="w-6 h-6 text-primary shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">Dürüstlük Bildirimi</h4>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Bu veriler firmaların kültür analizleriyle doğrudan eşleştirilecektir. Daha yüksek değil, en doğru puanı vermek kalıcı hedeflerinize ulaşmanızı sağlar.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 5 && (
            <motion.div key="step5" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
              <div className="text-center mb-10">
                <span className="inline-flex items-center gap-2 bg-[var(--color-success)]/10 text-[var(--color-success)] text-xs font-mono font-bold px-3 py-1 rounded-full border border-[var(--color-success)]/20 uppercase tracking-widest mb-4">
                  Analiz Tamamlandı
                </span>
                <h2 className="text-3xl font-mono font-bold text-white uppercase">Eşleşme Raporu</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="neo-box-inset p-4 rounded-2xl bg-black/40 border-white/5 flex flex-col items-center">
                  <h3 className="text-sm font-mono text-zinc-400 uppercase tracking-widest mb-4">Teknik & Yazılım İzi</h3>
                  <div className="w-full h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                        <PolarGrid stroke="rgba(255,255,255,0.1)" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#a1a1aa', fontSize: 10, fontFamily: 'monospace' }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                        <Radar name="Aday" dataKey="A" stroke="#4285F4" fill="#4285F4" fillOpacity={0.3} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="space-y-6 flex flex-col justify-center">
                   <div className="neo-box p-4 border border-white/5 bg-white/5">
                      <div className="text-xs font-mono text-zinc-500 uppercase">Psikolojik Profil Özeti</div>
                      <div className="mt-2 flex gap-2 flex-wrap">
                        {assessment.stress > 60 && <span className="bg-[var(--color-warning)]/20 text-[var(--color-warning)] border border-[var(--color-warning)]/30 px-2 py-1 rounded text-xs font-bold font-mono">Baskı Altında Odaklı</span>}
                        {assessment.stress <= 60 && <span className="bg-primary/20 text-primary border border-primary/30 px-2 py-1 rounded text-xs font-bold font-mono">Dengeli Reaksiyon</span>}
                        
                        {assessment.comfortZone > 60 && <span className="bg-purple-500/20 text-purple-400 border border-purple-500/30 px-2 py-1 rounded text-xs font-bold font-mono">Risk Alıcı, İnovatif</span>}
                        {assessment.comfortZone <= 60 && <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-1 rounded text-xs font-bold font-mono">Stabil, Garanti Odaklı</span>}
                        
                        {assessment.pace === 'fast' && <span className="bg-orange-500/20 text-orange-400 border border-orange-500/30 px-2 py-1 rounded text-xs font-bold font-mono">Yüksek Tempo İstiyor</span>}
                      </div>
                   </div>
                   <div className="neo-box p-4 border border-[var(--color-success)]/30 bg-[var(--color-success)]/5">
                     <p className="text-sm font-light text-zinc-300">
                       <strong className="text-[var(--color-success)] font-bold">100 üzerinden 85 genel yeterlilik</strong> saptandı. Profiliniz, özellikle <span className="text-white font-mono">{assessment.ideal || 'Sürdürülebilirlik'}</span> felsefesini destekleyen ve <span className="text-white font-mono">{assessment.workStyle || 'Ofis'}</span> ritmine uygun ekiplerle mükemmel uyum sağlıyor.
                     </p>
                   </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-primary" /> Algoritmik Olarak En Uyumlu Ofisler
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {calculateMatches().map((firm, idx) => (
                    <motion.div 
                      key={firm.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="neo-box p-6 border border-white/10 hover:border-primary/50 transition-colors group relative overflow-hidden"
                    >
                      <div className="absolute -top-10 -right-10 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all" />
                      <div className="flex justify-between items-start mb-4">
                        <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center relative z-10 overflow-hidden">
                          {firm.logo ? <img src={firm.logo} alt={firm.name} className="w-full h-full object-cover" /> : <span className="font-bold font-mono text-zinc-400">{firm.name[0]}</span>}
                        </div>
                        <div className="px-3 py-1 bg-[var(--color-success)]/10 border border-[var(--color-success)]/30 text-[var(--color-success)] rounded-full text-xs font-mono font-bold flex items-center gap-1 shadow-[0_0_10px_rgba(52,168,83,0.2)]">
                           %{firm.matchScore} UYUM
                        </div>
                      </div>
                      <h4 className="font-bold text-white text-lg relative z-10">{firm.name}</h4>
                      <p className="text-xs text-zinc-500 mb-4 font-mono relative z-10">{firm.lookingFor.disciplines.join(" • ")}</p>
                      
                      <Link to="/firm" className="w-full mt-2 h-10 flex items-center justify-center neo-btn text-xs font-bold text-white bg-white/5 hover:bg-primary hover:text-black rounded-lg transition-all relative z-10">
                        Ofisi İncele
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="mt-12 flex justify-center">
                 <Link to="/candidate" className="px-8 py-3 neo-box-inset font-bold text-zinc-400 hover:text-white transition-colors uppercase tracking-widest text-sm rounded-xl">
                    Kontrol Paneline Dön
                 </Link>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation buttons */}
        {step < 5 && (
          <div className="absolute bottom-0 left-0 w-full p-8 flex justify-between border-t border-white/5 bg-background/80 backdrop-blur">
            <button 
              onClick={() => setStep(step - 1)}
              disabled={step === 1}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-zinc-400 hover:text-white disabled:opacity-30 disabled:hover:text-zinc-400 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" /> Geri
            </button>
            <button 
              onClick={() => step === 4 ? submitAssessment() : setStep(step + 1)}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold bg-primary text-black transition-all hover:bg-primary/90 shadow-[0_0_15px_rgba(66,133,244,0.3)]"
            >
              {step === 4 ? 'Analizi Başlat' : 'Sonraki Adım'} <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
