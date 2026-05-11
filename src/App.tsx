/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Play, 
  Search, 
  ExternalLink, 
  Info, 
  SearchIcon, 
  X, 
  ChevronRight, 
  BookOpen, 
  Download, 
  Copy, 
  Check, 
  GraduationCap, 
  MessageSquare, 
  FileText, 
  Cpu, 
  Layers, 
  Gamepad2, 
  Lightbulb, 
  ShieldCheck, 
  Image as ImageIcon, 
  Presentation, 
  SquarePlay, 
  CheckCircle, 
  RefreshCw, 
  LayoutGrid, 
  Book, 
  Atom, 
  FileSearch,
  Filter,
  Star,
  ArrowLeft
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { cn } from './lib/utils';
import { AI_TOOLS, VIDEO_LESSONS, PROMPTS, type AITool } from './data/appData';

const ICONS: Record<string, any> = {
  MessageSquare, FileText, Sparkles, Search, Cpu, GraduationCap, Layers, 
  BookOpen, Gamepad2, Lightbulb, ShieldCheck, Image: ImageIcon, 
  Presentation, SquarePlay, CheckCircle, RefreshCw, LayoutGrid, Book, Atom, FileSearch
};

// --- Components ---

const GlassCard = ({ children, className, onClick }: { children: React.ReactNode, className?: string, onClick?: () => void }) => (
  <motion.div
    whileHover={onClick ? { y: -5, scale: 1.02 } : undefined}
    onClick={onClick}
    className={cn(
      "relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all duration-300",
      onClick && "cursor-pointer hover:bg-white/10 hover:border-white/20",
      className
    )}
  >
    {children}
  </motion.div>
);

const SectionTitle = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="mb-12 text-center">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl font-bold tracking-tight text-white md:text-5xl"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="mt-4 text-lg text-white/60"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const VideoModal = ({ isOpen, onClose, videoId, title }: { isOpen: boolean, onClose: () => void, videoId: string, title: string }) => {
  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-5xl overflow-hidden rounded-3xl bg-zinc-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
        >
          <X size={24} />
        </button>
        <div className="aspect-video w-full">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
            title={title}
            className="h-full w-full border-none"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        <div className="p-6">
          <h3 className="text-2xl font-bold text-white">{title}</h3>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ToolTutorialModal = ({ isOpen, onClose, tool }: { isOpen: boolean, onClose: () => void, tool: AITool | null }) => {
  if (!isOpen || !tool) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute right-6 top-6 rounded-full bg-white/5 p-2 text-white hover:bg-white/10 transition-colors"
        >
          <X size={20} />
        </button>
        
        <div className="flex items-center gap-4 mb-6">
          <div className="rounded-full bg-indigo-500/20 p-3 text-indigo-400">
            {React.createElement(ICONS[tool.icon] || Info, { size: 32 })}
          </div>
          <div>
            <h3 className="text-3xl font-bold text-white">{tool.name}</h3>
            <span className="text-sm text-white/50">{tool.category}</span>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h4 className="text-lg font-semibold text-indigo-400 mb-2">Нұсқаулық</h4>
            <p className="text-white/80 leading-relaxed text-lg">
              {tool.tutorial}
            </p>
          </div>
          
          <div className="flex gap-4 pt-4">
            <a 
              href={tool.url} 
              target="_blank" 
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-500 transition-all active:scale-95"
            >
              Құралды ашу <ExternalLink size={18} />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function App() {
  const [activeVideo, setActiveVideo] = useState<typeof VIDEO_LESSONS[0] | null>(VIDEO_LESSONS[0]);
  const [activeToolTutorial, setActiveToolTutorial] = useState<AITool | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Барлығы');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [copiedPrompt, setCopiedPrompt] = useState<number | null>(null);

  const categories = ['Барлығы', ...new Set(AI_TOOLS.map(t => t.category))];

  const filteredTools = useMemo(() => {
    return AI_TOOLS.filter(tool => {
      const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tool.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'Барлығы' || tool.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const copyPrompt = (idx: number, prompt: string) => {
    navigator.clipboard.writeText(prompt);
    setCopiedPrompt(idx);
    setTimeout(() => setCopiedPrompt(null), 2000);
  };

  return (
    <div className="flex h-screen flex-col bg-[#050505] font-sans text-[#F0F0F0] selection:bg-indigo-500/30 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[60%] bg-indigo-900/10 rounded-full blur-[120px]"></div>
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[50%] bg-emerald-900/5 rounded-full blur-[100px]"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-20 flex h-16 shrink-0 items-center justify-between border-b border-white/5 bg-black/40 px-8 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-indigo-500 to-emerald-400 font-bold text-black shadow-lg shadow-indigo-500/20">
            AI
          </div>
          <span className="text-lg font-bold tracking-tight uppercase">
            AI Ұстаз <span className="font-light italic text-indigo-400">Digital</span>
          </span>
        </div>
        <div className="hidden gap-8 text-sm font-medium text-white/40 md:flex">
          <button className="border-b-2 border-indigo-500 pb-1 text-white transition-all">Басты бет</button>
          <button className="transition-colors hover:text-white">Курстар</button>
          <button className="transition-colors hover:text-white">Қауымдастық</button>
          <button className="transition-colors hover:text-white">Қолдау</button>
        </div>
        <div className="flex items-center gap-4">
          <button className="rounded-full bg-white/5 border border-white/10 px-4 py-2 text-xs font-semibold hover:bg-white/10 transition-all">Кіру</button>
          <button className="rounded-full bg-indigo-600 px-5 py-2 text-xs font-bold shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-all active:scale-95">Тіркелу</button>
        </div>
      </nav>

      {/* Main Layout Area */}
      <main className="relative z-10 flex flex-1 overflow-hidden p-6 gap-6">
        
        {/* Left Sidebar: Tools Directory */}
        <aside className="flex w-1/4 min-w-[300px] flex-col gap-4 overflow-hidden">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-indigo-400">AI Құралдар</h3>
            <span className="rounded border border-indigo-500/20 bg-indigo-500/10 px-2 py-0.5 text-[10px] font-bold text-indigo-300">
              {AI_TOOLS.length} БАЗА
            </span>
          </div>

          {/* Filters & Search Mini */}
          <div className="space-y-3">
            <div className="relative">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={14} />
              <input
                type="text"
                placeholder="Іздеу..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-white/5 bg-white/5 py-2 pl-9 pr-4 text-xs text-white placeholder-white/20 focus:border-indigo-500/30 focus:outline-none transition-all"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "whitespace-nowrap rounded-lg px-3 py-1.5 text-[10px] font-bold transition-all",
                    activeCategory === cat 
                      ? "bg-indigo-600 text-white" 
                      : "bg-white/5 text-white/40 hover:bg-white/10"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Tools List Scrollable */}
          <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
            {filteredTools.map((tool) => (
              <motion.div
                key={tool.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="group relative cursor-pointer rounded-2xl border border-white/10 bg-white/5 p-4 transition-all hover:border-indigo-500/40 hover:bg-white/[0.07]"
                onClick={() => setActiveToolTutorial(tool)}
              >
                <div className="mb-3 flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-indigo-400 group-hover:scale-110 transition-transform">
                    {React.createElement(ICONS[tool.icon] || Info, { size: 20 })}
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={(e) => toggleFavorite(tool.id, e)}
                      className={cn(
                        "rounded-full p-1.5 transition-colors",
                        favorites.includes(tool.id) ? "text-yellow-400" : "text-white/10 hover:text-white/30"
                      )}
                    >
                      <Star size={14} fill={favorites.includes(tool.id) ? "currentColor" : "none"} />
                    </button>
                    <span className={cn(
                      "rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider border",
                      tool.pricing === 'Тегін' ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400" : 
                      "border-indigo-500/30 bg-indigo-500/10 text-indigo-400"
                    )}>
                      {tool.pricing}
                    </span>
                  </div>
                </div>
                <h4 className="text-sm font-bold text-white">{tool.name}</h4>
                <p className="mt-1 text-[11px] leading-relaxed text-white/40 line-clamp-2">
                  {tool.description}
                </p>
                <div className="mt-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a 
                    href={tool.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex-1 rounded-lg bg-indigo-600/80 py-1.5 text-center text-[10px] font-bold text-white hover:bg-indigo-600"
                  >
                    Ашу
                  </a>
                  <button className="flex-1 rounded-lg bg-white/10 py-1.5 text-[10px] font-bold text-white hover:bg-white/20">
                    Нұсқаулық
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </aside>

        {/* Center Section: Hero & Player */}
        <section className="flex flex-1 flex-col gap-6 overflow-hidden">
          {/* Hero Minimal */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden rounded-[2.5rem] border border-white/5 bg-gradient-to-br from-indigo-950/20 to-black p-10 shadow-2xl"
          >
            <div className="relative z-10">
              <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl">
                Цифрлық интеллект — <br />
                <span className="bg-gradient-to-r from-indigo-400 to-emerald-400 bg-clip-text font-light italic text-transparent">
                  заманауи мұғалімнің серігі
                </span>
              </h1>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/50">
                Білім берудің жаңа стандарттары мен AI құралдарының бірегей цифрлық кітапханасы. 
                Уақытыңызды үнемдеңіз және сабақтарыңызды интерактивті етіңіз.
              </p>
            </div>
            
            <div className="absolute -bottom-10 -right-10 pointer-events-none opacity-20">
              <div className="flex h-64 w-64 items-center justify-center rounded-full border-[10px] border-indigo-500/20">
                <div className="flex h-40 w-40 animate-pulse items-center justify-center rounded-full border-[6px] border-emerald-500/30">
                  <Sparkles className="text-indigo-400" size={48} />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Main Content Area (Video or Featured) */}
          <div className="flex flex-1 flex-col overflow-hidden rounded-[2.5rem] border border-white/5 bg-zinc-900/50">
            {activeVideo ? (
              <div className="flex flex-1 flex-col overflow-hidden">
                <div className="relative flex-1 bg-black">
                   <iframe
                    src={`https://www.youtube.com/embed/${activeVideo.youtubeId}`}
                    title={activeVideo.title}
                    className="h-full w-full border-none"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="flex h-20 items-center justify-between border-t border-white/5 bg-black/40 px-8">
                  <div>
                    <h3 className="text-lg font-bold text-white">{activeVideo.title}</h3>
                    <p className="text-xs text-white/40">{activeVideo.description}</p>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] text-indigo-400 tabular-nums">00:00 / {activeVideo.duration}</span>
                      <div className="h-1 w-32 rounded-full bg-white/10 overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: "33%" }}
                          className="h-full bg-indigo-500"
                        />
                      </div>
                    </div>
                    <button className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest hover:underline">Толық экран</button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-1 items-center justify-center text-center p-12">
                <div className="max-w-md">
                  <Play className="mx-auto mb-6 text-indigo-500/40" size={64} />
                  <h3 className="text-2xl font-bold">Видеоны таңдаңыз</h3>
                  <p className="mt-2 text-white/40">Оң жақтағы тізімнен AI бойынша видео сабақты таңдап, оқуды бастаңыз.</p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Right Sidebar: Resources & Prompts */}
        <aside className="flex w-1/4 min-w-[300px] flex-col gap-6 overflow-hidden">
          
          {/* Featured Prompts Mini */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-emerald-400 px-1">Промпттар</h3>
            <div className="rounded-2xl border border-indigo-500/20 bg-indigo-900/10 p-5 shadow-inner">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-xs font-bold text-indigo-300">
                  <Sparkles size={14} /> Күн промпты
                </div>
                <button 
                  onClick={() => copyPrompt(99, PROMPTS[0].prompt)}
                  className="rounded-lg bg-indigo-500/20 p-1.5 text-indigo-400 hover:bg-indigo-500 hover:text-white transition-all"
                >
                  {copiedPrompt === 99 ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>
              <p className="text-[11px] italic leading-relaxed text-white/70 line-clamp-3">
                "{PROMPTS[0].prompt}"
              </p>
              <button className="mt-4 w-full rounded-xl border border-indigo-500/30 bg-indigo-500/5 py-2 text-[10px] font-black text-indigo-300 transition-all hover:bg-indigo-500/20">
                БАРЛЫҚ ПРOMПТТАР
              </button>
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-between px-1">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/40">Материалдар</h3>
            <a 
              href="https://drive.google.com/drive/folders/1S1OmU3CAf7ot54IZhuHlP6HERvFsoSOo" 
              target="_blank" 
              rel="noreferrer"
              className="text-[10px] font-bold text-indigo-400 hover:underline"
            >
              DRIVE <ExternalLink size={10} className="inline ml-1" />
            </a>
          </div>

          {/* Resources List */}
          <div className="flex flex-1 flex-col gap-3 overflow-y-auto pr-2 custom-scrollbar">
            {/* Featured Resources */}
            {[
              { name: 'Промпттар жинағы 2024', type: 'PDF', color: 'bg-red-500/20 text-red-400', size: '2.4 MB' },
              { name: 'Сабақ үлгілері (Lesson Templates)', type: 'DOCX', color: 'bg-blue-500/20 text-blue-400', size: '1.8 MB' },
              { name: 'AI Презентация нұсқаулығы', type: 'PPTX', color: 'bg-orange-500/20 text-orange-400', size: '4.2 MB' }
            ].map((res, i) => (
              <div key={i} className="group flex flex-col gap-3 rounded-2xl border border-white/5 bg-white/5 p-4 transition-all hover:bg-white/10">
                <div className="flex items-center gap-3">
                  <div className={cn("flex h-9 w-9 items-center justify-center rounded-lg font-bold text-[10px]", res.color)}>
                    {res.type}
                  </div>
                  <div className="overflow-hidden">
                    <h4 className="truncate text-[11px] font-bold text-white group-hover:text-indigo-400 transition-colors">{res.name}</h4>
                    <p className="text-[10px] text-white/30 truncate">{res.size} • Жүктелген</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 rounded-lg bg-white/10 py-1.5 text-[10px] font-bold text-white hover:bg-white/20 transition-all">Қарау</button>
                  <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white transition-all">
                    <Download size={14} />
                  </button>
                </div>
              </div>
            ))}

            {/* Video Lesson Mini-List */}
            <div className="mt-4 space-y-3">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-white/20">Басқа видеолар</h4>
              {VIDEO_LESSONS.map((v) => (
                <div 
                  key={v.id} 
                  onClick={() => setActiveVideo(v)}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-xl p-2 transition-all hover:bg-white/5",
                    activeVideo?.id === v.id ? "bg-white/10 border border-white/10" : "opacity-60"
                  )}
                >
                  <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-zinc-800">
                    <img src={v.thumbnail} className="h-full w-full object-cover opacity-50" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Play size={12} fill="white" className="text-white" />
                    </div>
                  </div>
                  <div className="overflow-hidden">
                    <p className="truncate text-[10px] font-bold text-white">{v.title}</p>
                    <p className="text-[9px] text-white/40">{v.duration} • AI Tutorial</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </main>

      {/* Footer Status Bar */}
      <footer className="relative z-20 flex h-10 shrink-0 items-center justify-between border-t border-white/5 bg-black/80 px-8 text-[10px] font-bold tracking-widest text-white/40 uppercase">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
            </span>
            <span>Платформа Статусы: <span className="text-emerald-500">Белсенді</span></span>
          </div>
          <span>Қазір онлайн: 1,204 мұғалім</span>
        </div>
        <div className="flex items-center gap-6">
          <span>© 2026 AI ҰСТАЗ EDUCATION PROJECT</span>
          <span className="text-indigo-400">v2.1 Stable</span>
        </div>
      </footer>

      {/* Tutorial Modal */}
      <AnimatePresence>
        {activeToolTutorial && (
          <ToolTutorialModal 
            isOpen={true} 
            onClose={() => setActiveToolTutorial(null)} 
            tool={activeToolTutorial} 
          />
        )}
      </AnimatePresence>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.1);
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}

