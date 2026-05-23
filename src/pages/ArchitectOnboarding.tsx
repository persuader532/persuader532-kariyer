import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { BrainCircuit, CheckCircle2, Clock, PlayCircle, Loader2, FileText, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

type Step = 'intro' | 'survey1' | 'survey2' | 'cases' | 'analyzing';

export default function ArchitectOnboarding() {
  const [step, setStep] = useState<Step>('intro');
  const [progress, setProgress] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [selectedCase, setSelectedCase] = useState<number | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (step === 'survey1' || step === 'survey2') {
      setTimeLeft(45);
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            if (step === 'survey1') handleNext('survey2');
            else if (step === 'survey2') handleNext('cases');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [step]);

  useEffect(() => {
    if (step === 'analyzing') {
      let currentProgress = 0;
      const interval = setInterval(() => {
        currentProgress += Math.floor(Math.random() * 10) + 5;
        if (currentProgress > 100) currentProgress = 100;
        setProgress(currentProgress);
        if (currentProgress >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            navigate('/dashboard');
          }, 800);
        }
      }, 300);
      return () => clearInterval(interval);
    }
  }, [step, navigate]);

  const handleNext = (nextStep: Step) => {
    setStep(nextStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const caseStudies = [
    { id: 1, title: 'Biyofilik Ofis', desc: 'Doğal ışıksız bir alanda biyo-faktörleri artırarak verimli bir açık ofis kurgulama.' },
    { id: 2, title: 'Kentsel Dönüşüm', desc: 'Mevcut statik yapıyı koruyan, enerji üreten dinamik yeni cephe donatısı tasarımı.' },
    { id: 3, title: 'Tarihi Doku', desc: '19. yüzyıl yapısını, modern çelik/cam modüllerle entegre eden sanat galerisi projesi.' }
  ];

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center py-8">
      <div className="w-full max-w-4xl neo-box overflow-hidden relative">
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="p-8 md:p-14 min-h-[500px] flex flex-col items-center justify-center text-center relative z-10">
          
          <AnimatePresence mode="wait">
            {step === 'intro' && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex flex-col items-center w-full"
              >
                <div className="w-20 h-20 neo-box-inset rounded-2xl flex items-center justify-center mb-10 border border-primary/20 shadow-[0_0_30px_rgba(66,133,244,0.15)]">
                  <BrainCircuit className="w-10 h-10 text-primary neon-text-blue" />
                </div>
                <h2 className="text-3xl md:text-5xl font-mono font-bold mb-6 text-white uppercase tracking-tighter">Değerlendirme Başlıyor</h2>
                <p className="text-zinc-400 mb-12 text-lg max-w-2xl font-light leading-relaxed">
                  İki aşamalı süreli anket, yetkinlik vaka analizi (case study) ve süreç onayı durumunda <strong className="text-white">AI Avatar</strong> mülakatı gerçekleştirilecektir.
                </p>
                <button 
                  onClick={() => handleNext('survey1')}
                  className="neo-btn h-14 px-12 text-primary font-bold rounded-xl hover:text-white hover:neon-border-blue transition-all text-lg flex items-center gap-3 uppercase tracking-wider font-mono shadow-[0_0_20px_rgba(45,45,53,1)]"
                >
                  <PlayCircle className="w-6 h-6" /> Süreci Başlat
                </button>
              </motion.div>
            )}

            {step === 'survey1' && (
              <motion.div
                key="survey1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col items-center w-full max-w-2xl"
              >
                <div className="w-full flex justify-between items-center mb-10">
                  <span className="text-zinc-400 font-mono font-bold uppercase text-sm px-4 py-2 neo-box-inset rounded-lg border border-white/5">Aşama 1 : Psikolojik Analiz</span>
                  <div className={cn(
                    "flex items-center gap-2 font-mono text-lg font-bold px-4 py-2 neo-box-inset rounded-lg transition-colors border",
                    timeLeft <= 10 ? "text-[var(--color-danger)] neon-text-red border-[var(--color-danger)]/50 shadow-[0_0_15px_rgba(234,67,53,0.2)]" : "text-[var(--color-warning)] neon-text-yellow border-[var(--color-warning)]/20"
                  )}>
                    <Clock className="w-5 h-5" /> {timeLeft}s
                  </div>
                </div>

                <div className="neo-box-inset w-full p-8 md:p-10 rounded-2xl text-left border border-white/5 mb-8 shadow-inner">
                  <h3 className="text-xl font-bold text-white mb-8 leading-snug">
                    Ofis içinde beklenmeyen tasarım revizyonu talep edildiğinde sistemdeki ilk hamleniz hangisidir?
                  </h3>
                  <div className="space-y-4">
                    {['Bireysel inisiyatif alıp çözümü modelledikten sonra takımı bilgilendirmek.','Önce detaylı bir master-plan revizyonu yapıp, riskleri yöneticimle analiz etmek.','Tüm ekibi toplayıp demokratik bir çözüm ve iş bölümü tasavvur etmek.','Süreci sorgulayıp, revizyonun arkasındaki nedeni kavramak adına tartışma açmak.'].map((opt, i) => (
                      <button key={i} onClick={() => handleNext('survey2')} className="w-full text-left p-5 neo-btn rounded-xl text-zinc-300 hover:text-white hover:border-primary/50 transition-all font-light leading-relaxed">
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 'survey2' && (
              <motion.div
                key="survey2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col items-center w-full max-w-2xl"
              >
                <div className="w-full flex justify-between items-center mb-10">
                  <span className="text-zinc-400 font-mono font-bold uppercase text-sm px-4 py-2 neo-box-inset rounded-lg border border-white/5">Aşama 2 : Kültürel Kod</span>
                  <div className={cn(
                    "flex items-center gap-2 font-mono text-lg font-bold px-4 py-2 neo-box-inset rounded-lg transition-colors border",
                    timeLeft <= 10 ? "text-[var(--color-danger)] neon-text-red border-[var(--color-danger)]/50 shadow-[0_0_15px_rgba(234,67,53,0.2)]" : "text-[var(--color-warning)] neon-text-yellow border-[var(--color-warning)]/20"
                  )}>
                    <Clock className="w-5 h-5" /> {timeLeft}s
                  </div>
                </div>

                <div className="neo-box-inset w-full p-8 md:p-10 rounded-2xl text-left border border-white/5 mb-8">
                  <h3 className="text-xl font-bold text-white mb-8 leading-snug">
                    Hangi takım hiyerarşisi mental ve tasarımsal verimliliğinizi maksimum noktaya ulaştırır?
                  </h3>
                  <div className="space-y-4">
                    {['Dikey ve katı hiyerarşi; herkes görev tanımına tam sadakat gösterdiğinde çalışırım.','Yatay ve otonom; inisiyatifi alabildiğim her senaryoda maksimum güce ulaşırım.','Proje bazlı esneklik; dinamik ekiplerle her seferinde yeni maceralar.','İzole ve sessiz; odaklanmama izin verildiği takdirde her kültüre adapte olurum.'].map((opt, i) => (
                      <button key={i} onClick={() => handleNext('cases')} className="w-full text-left p-5 neo-btn rounded-xl text-zinc-300 hover:text-white hover:border-primary/50 transition-all font-light leading-relaxed">
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 'cases' && (
              <motion.div
                key="cases"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col items-center w-full"
              >
                <div className="text-center mb-12">
                  <span className="text-primary neon-text-blue font-mono font-bold uppercase text-sm mb-4 inline-block">Aşama 3: Case Study</span>
                  <h2 className="text-3xl lg:text-4xl font-mono font-bold mb-4 text-white uppercase tracking-tight">Pratik Vaka Seçimi</h2>
                  <p className="text-zinc-400 font-light max-w-lg mx-auto">Uzmanlığınızı ve stres altındaki problem çözme refleksinizi inceleyeceğimiz senaryolardan birini belirleyin.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left mb-10">
                  {caseStudies.map((cs) => (
                    <div 
                      key={cs.id}
                      onClick={() => setSelectedCase(cs.id)}
                      className={cn(
                        "neo-box-inset p-8 rounded-2xl cursor-pointer border transition-all flex flex-col gap-5",
                        selectedCase === cs.id ? "border-[var(--color-success)]/50 shadow-[inset_0_0_20px_rgba(52,168,83,0.1),_0_0_15px_rgba(52,168,83,0.3)]" : "border-white/5 hover:border-white/20"
                      )}
                    >
                      <div className="w-12 h-12 neo-box rounded-xl flex items-center justify-center text-zinc-400 mb-2">
                        <FileText className="w-6 h-6" />
                      </div>
                      <h4 className="font-bold text-white text-lg font-mono tracking-tight">{cs.title}</h4>
                      <p className="text-sm text-zinc-400 font-light flex-1 leading-relaxed">{cs.desc}</p>
                      
                      {selectedCase === cs.id && (
                        <div className="flex items-center justify-end gap-2 text-[var(--color-success)] neon-text-green text-sm font-bold mt-2 font-mono uppercase tracking-widest pt-4 border-t border-[var(--color-success)]/20">
                           <CheckCircle2 className="w-4 h-4" /> SEÇİLDİ
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <button 
                  disabled={!selectedCase}
                  onClick={() => handleNext('analyzing')}
                  className="neo-btn h-14 px-12 text-primary font-bold rounded-xl disabled:opacity-30 disabled:cursor-not-allowed hover:text-white hover:neon-border-blue transition-all flex items-center gap-2 font-mono uppercase tracking-widest text-sm"
                >
                  Çözümü İlet ve Analize Geç <ChevronRight className="w-5 h-5" />
                </button>
              </motion.div>
            )}

            {step === 'analyzing' && (
              <motion.div
                key="analyzing"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center w-full justify-center py-10"
              >
                <div className="relative mb-16 flex justify-center items-center">
                  <div className="absolute w-44 h-44 bg-primary/10 blur-[60px] rounded-full" />
                  <Loader2 className="w-20 h-20 text-primary neon-text-blue animate-spin relative z-10" />
                  <div className="absolute inset-0 flex items-center justify-center font-mono font-bold text-3xl text-white z-20 mt-40">
                    {progress}%
                  </div>
                </div>
                
                <h2 className="text-2xl font-mono font-bold mb-6 text-white uppercase tracking-widest">Nöral Ağ İşleniyor</h2>
                
                <div className="h-8 overflow-hidden w-full max-w-lg text-center">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={Math.floor(progress / 25)}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-[var(--color-success)] neon-text-green font-mono text-sm leading-8 uppercase tracking-widest"
                    >
                      {progress < 30 && "01 // PSiKOLOJİK METRİKLER DERLENİYOR"}
                      {progress >= 30 && progress < 60 && "02 // VAKA ÇÖZÜMÜ MİMARİ ANALİZDEN GEÇİYOR"}
                      {progress >= 60 && progress < 90 && "03 // OFİS VERİTABANI İLE KÜLTÜREL EŞLEŞME"}
                      {progress >= 90 && "04 // MÜLAKAT ONAYI OLUŞTURULUYOR"}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
