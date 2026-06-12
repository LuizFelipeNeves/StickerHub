import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { StickerCard, MissingStickerPlaceholder } from '../components/cards/StickerCard';
import { Button } from '@/components/ui/button';
import { 
  BookOpen, 
  Trophy, 
  Download, 
  Share2
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const Album = () => {
  const { stickers, user, setSelectedSticker, language, t, albums, activeAlbumId } = useApp();

  const activeAlbum = albums.find(a => a.id === activeAlbumId) || albums[0];
  const sections = activeAlbum?.sections || [];
  const completionRate = (user.stats.uniqueOwned / user.stats.totalPossible) * 100 || 0;

  const [pdfStatus, setPdfStatus] = useState<'idle' | 'generating' | 'ready'>('idle');
  const [shareStatus, setShareStatus] = useState<'idle' | 'copying' | 'copied'>('idle');
  const [expandStatus, setExpandStatus] = useState<'idle' | 'expanding' | 'expanded'>('idle');

  const triggerPdfDownload = () => {
    setPdfStatus('generating');
    setTimeout(() => {
      setPdfStatus('ready');
      setTimeout(() => setPdfStatus('idle'), 2000);
    }, 1500);
  };

  const triggerShare = () => {
    setShareStatus('copying');
    setTimeout(() => {
      setShareStatus('copied');
      setTimeout(() => setShareStatus('idle'), 2000);
    }, 1200);
  };

  const triggerExpand = () => {
    setExpandStatus('expanding');
    setTimeout(() => {
      setExpandStatus('expanded');
      setTimeout(() => setExpandStatus('idle'), 2000);
    }, 1000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="p-6 lg:p-10 space-y-10 max-w-7xl mx-auto"
    >
      {/* Album Header/Hero */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 group shadow-2xl">
         <div className="absolute inset-0 z-0 opacity-20 dark:opacity-40">
            <img 
               src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=1920&h=600" 
               className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 blur-sm" 
               referrerPolicy="no-referrer"
               alt="Hero cover banner"
            />
         </div>
         <div className="absolute inset-0 bg-gradient-to-tr from-white via-white/85 dark:from-slate-950 dark:via-slate-950/85 to-primary/20 z-10" />
         
         <div className="relative z-20 p-8 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-6 max-w-xl">
               <div className="flex items-center gap-3">
                  <div className="w-14 h-14 bg-primary/10 dark:bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center text-primary dark:text-primary border border-primary/20 dark:border-white/10 shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                    <BookOpen size={28} />
                  </div>
                  <div>
                    <h1 className="text-3xl lg:text-5xl font-black font-display tracking-tighter text-slate-900 dark:text-white uppercase italic leading-none">{activeAlbum?.name || t('album.title')}</h1>
                    <p className="text-primary font-black uppercase italic tracking-widest text-xs mt-1.5">{t('album.subtitle')}</p>
                  </div>
                </div>

                <div className="space-y-4 font-sans">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-gray-400">{t('album.statsTitle')}</span>
                    <span className="text-3xl font-black italic text-slate-900 dark:text-white ring-1 ring-slate-300 dark:ring-white/10 px-3 py-1 bg-slate-100 dark:bg-white/5 rounded-lg\">{completionRate.toFixed(1)}%</span>
                  </div>
                  <div className="h-4 w-full bg-slate-200 dark:bg-white/5 border border-slate-300 dark:border-white/10 rounded-full overflow-hidden p-1 backdrop-blur-sm">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${completionRate}%` }}
                      className="h-full bg-gradient-to-r from-primary to-accent rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]" 
                    />
                  </div>
                  <div className="flex gap-6 pt-2">
                     <div className="flex flex-col">
                        <span className="text-[10px] font-black uppercase text-slate-500 dark:text-gray-400 tracking-tighter">{t('album.statsUnique')}</span>
                        <span className="text-xl font-black italic text-slate-900 dark:text-white">{user.stats.uniqueOwned}</span>
                     </div>
                     <div className="flex flex-col border-l border-slate-300 dark:border-white/10 pl-6">
                        <span className="text-[10px] font-black uppercase text-slate-500 dark:text-gray-400 tracking-tighter">{t('album.statsMissing')}</span>
                        <span className="text-xl font-black italic text-slate-500 dark:text-gray-400">{user.stats.missingCount}</span>
                     </div>
                  </div>
               </div>
            </div>


          </div>
      </div>

      {/* Pages / Sections */}
      <div className="space-y-12">
        {sections.map((section, idx) => (
          <div key={section.name} className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="flex-1 h-[1px] bg-border" />
              <h2 className="text-2xl lg:text-3xl font-black font-display uppercase italic tracking-tighter flex items-center gap-4 text-foreground">
                <span className="text-primary font-black">{String(idx + 1).padStart(2, '0')}</span>
                {section.name}
              </h2>
              <div className="flex-1 h-[1px] bg-border" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {section.stickerNumbers.map((num) => {
                const sticker = stickers.find(s => s.number === num);
                if (sticker) {
                  return sticker.isOwned ? (
                    <StickerCard 
                      key={sticker.id} 
                      sticker={sticker} 
                      variant="collection" 
                      onClick={() => setSelectedSticker(sticker)} 
                    />
                  ) : (
                    <div key={sticker.id} onClick={() => setSelectedSticker(sticker)}>
                      <MissingStickerPlaceholder number={sticker.number} name={sticker.name} country={sticker.country} />
                    </div>
                  );
                }
                // Fallback placeholder if sticker data is not yet initialized
                return (
                  <div key={`ph-${num}`} onClick={() => setSelectedSticker(stickers[0] || null)}>
                    <MissingStickerPlaceholder number={num} />
                  </div>
                );
              })}
              
              {/* If section is empty, display info */}
              {section.stickerNumbers.length === 0 && (
                <div className="col-span-full py-8 text-center text-xs text-muted-foreground font-sans">
                  Nenhuma figurinha cadastrada nesta seção.
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Album;
