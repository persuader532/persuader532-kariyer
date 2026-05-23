import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import LandingPage from './pages/LandingPage';
import ArchitectOnboarding from './pages/ArchitectOnboarding';
import CandidateDashboard from './pages/CandidateDashboard';
import CandidateAssessment from './pages/CandidateAssessment';
import FirmDashboard from './pages/FirmDashboard';
import CompetitionPage from './pages/CompetitionPage';
import ProjectLibrary from './pages/ProjectLibrary';
import KonseptPost from './pages/KonseptPost';
import { Compass, Briefcase, UserCircle, ChevronRight, Menu, X, Trophy, Library, Send } from 'lucide-react';
import { useState } from 'react';
import { cn } from './lib/utils';
import { Toaster } from 'sonner';
import { AppProvider } from './stores/AppContext';

function Navigation() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: '/konseptpost', label: 'KonseptPost', icon: Send },
    { href: '/library', label: 'Proje Kütüphanesi', icon: Library },
    { href: '/competition', label: '17.5K $ Yarışma', icon: Trophy, special: true },
    { href: '/dashboard', label: 'Aday Paneli', icon: UserCircle },
    { href: '/firm', label: 'Ofis Paneli', icon: Briefcase },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full mb-4 pt-4 px-4 font-mono">
      <div className="neo-box container mx-auto px-6 h-16 flex items-center justify-between max-w-7xl">
        <div className="flex items-center gap-1">
           <span className="font-bold text-xl tracking-tighter text-white">KP<span className="text-zinc-500 font-light mx-2">|</span></span>
           <Link to="/" className="flex items-center gap-2 group">
             <div className="neo-box-inset p-1.5 rounded-lg flex items-center justify-center border border-white/5 group-hover:neon-border-blue transition-colors">
               <Compass className="w-4 h-4 text-primary group-hover:neon-text-blue transition-all" />
             </div>
             <span className="font-bold text-lg tracking-tighter text-foreground group-hover:neon-text-blue transition-all">
               mimari<span className="text-primary neon-text-blue">kariyer</span>
             </span>
           </Link>
        </div>
        
        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6">
          <div className="flex gap-4">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    "flex items-center gap-2 text-sm font-bold transition-colors hover:text-primary px-2",
                    isActive ? "text-primary neon-text-blue" : "text-zinc-500 hover:neon-text-blue",
                    link.special ? "text-[var(--color-warning)] hover:neon-text-yellow animate-pulse" : ""
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {link.label}
                </Link>
              );
            })}
          </div>
          <div className="h-6 w-px bg-white/10 mx-2" />
          <div className="flex items-center gap-3">
            <Link to="/onboarding" className="text-sm font-bold text-zinc-500 hover:text-white">Giriş Yap</Link>
            <Link 
              to="/onboarding" 
              className="neo-btn flex items-center justify-center gap-2 rounded-lg text-sm font-bold text-primary hover:text-white hover:neon-border-blue transition-all h-9 px-5"
            >
              Kayıt Ol <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden p-2 text-zinc-500 hover:text-white transition-colors" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden mt-4 mx-4 neo-box p-4"
          >
            <div className="flex flex-col gap-4">
              {links.map(link => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-3 text-sm font-bold p-3 neo-box-inset rounded-lg",
                    link.special ? "text-[var(--color-warning)]" : "text-zinc-500 hover:text-primary"
                  )}
                >
                  <link.icon className="w-4 h-4" />
                  {link.label}
                </Link>
              ))}
              <div className="h-px w-full bg-white/5 my-2" />
              <Link to="/onboarding" onClick={() => setIsOpen(false)} className="neo-btn p-3 text-center rounded-lg text-sm font-bold text-primary">Bize Katıl</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><LandingPage /></PageWrapper>} />
        <Route path="/onboarding" element={<PageWrapper><ArchitectOnboarding /></PageWrapper>} />
        <Route path="/assessment" element={<PageWrapper><CandidateAssessment /></PageWrapper>} />
        <Route path="/dashboard" element={<PageWrapper><CandidateDashboard /></PageWrapper>} />
        <Route path="/firm" element={<PageWrapper><FirmDashboard /></PageWrapper>} />
        <Route path="/competition" element={<PageWrapper><CompetitionPage /></PageWrapper>} />
        <Route path="/library" element={<PageWrapper><ProjectLibrary /></PageWrapper>} />
        <Route path="/konseptpost" element={<PageWrapper><KonseptPost /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
      transition={{ duration: 0.3 }}
      className="flex-1 w-full"
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col font-sans bg-background text-foreground overflow-x-hidden selection:bg-primary/30">
          <Navigation />
          <main className="flex-1 flex flex-col px-4">
            <AnimatedRoutes />
          </main>
          <Toaster theme="dark" position="bottom-right" toastOptions={{
            style: {
              background: '#18181b', // zinc-900
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#fff',
            },
            className: 'font-mono'
          }} />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
