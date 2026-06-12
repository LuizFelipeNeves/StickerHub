import React from 'react';
import { motion } from 'motion/react';
import { Sticker } from '../../types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Trophy, 
  MapPin, 
  User as UserIcon,
  ShoppingBag,
  ArrowLeftRight,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface StickerCardProps {
  key?: React.Key;
  sticker: Sticker;
  onClick?: () => void;
  variant?: 'compact' | 'premium' | 'collection';
}

export const StickerCard = ({ sticker, onClick, variant = 'premium' }: StickerCardProps) => {
  const isLegendary = sticker.rarity === 'Legendary';
  const isRare = sticker.rarity === 'Rare';

  const rarityColors = {
    Common: 'from-slate-50 dark:from-slate-900 to-white dark:to-zinc-950',
    Rare: 'from-blue-50/70 dark:from-blue-950/30 to-blue-50/10 dark:to-transparent',
    Legendary: 'from-amber-50/80 dark:from-amber-950/30 to-yellow-50/10 dark:to-transparent',
  };

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.015 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onClick={onClick}
      className={cn(
        "group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer border border-slate-200 dark:border-slate-800 bg-white dark:bg-card",
        variant === 'compact' ? 'w-full' : 'w-full max-w-[240px]',
        isLegendary && "ring-2 ring-amber-400/50 shadow-[0_8px_24px_rgba(217,119,6,0.12)]",
        isRare && "ring-1 ring-blue-300/40 shadow-[0_8px_20px_rgba(37,99,235,0.06)]"
      )}
    >
      {/* Background Glow */}
      <div className={cn(
        "absolute inset-0 z-0 bg-gradient-to-b opacity-100",
        rarityColors[sticker.rarity]
      )} />

      {/* Shine effect */}
      <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-tr from-white/20 via-transparent to-transparent opacity-45" />

      {/* Rarity Badge */}
      <div className="absolute top-2 right-2 z-30">
        <Badge className={cn(
          "text-[8px] font-black uppercase tracking-wider backdrop-blur-md border",
          isLegendary ? "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/50" : 
          isRare ? "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-950/20 dark:text-blue-450 dark:border-blue-900/50" : 
          "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350 border-slate-200 dark:border-slate-700"
        )}>
          {sticker.rarity}
        </Badge>
      </div>

      {/* Image Area */}
      <div className="absolute inset-x-3 inset-y-3 z-10 flex flex-col">
        <div className="relative h-[65%] w-full overflow-hidden rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
          <img 
            src={sticker.imageUrl} 
            alt={sticker.name} 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-102 group-hover:scale-108"
          />
        </div>

        {/* Content Area */}
        <div className="flex-1 mt-3 flex flex-col justify-between">
          <div>
            <p className="text-[9px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-tighter mb-0.5">{sticker.country} • {sticker.number}</p>
            <h3 className="text-sm font-black font-display uppercase italic tracking-tighter text-foreground leading-tight group-hover:text-primary transition-colors truncate">{sticker.name}</h3>
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className={cn(
               "text-xs font-black italic",
               isLegendary ? "text-amber-600 dark:text-amber-400 font-black" : "text-foreground"
            )}>
               ${sticker.marketPrice.toFixed(2)}
            </span>
            <button className="bg-primary/10 text-primary hover:bg-primary hover:text-white px-3 py-1 rounded-full text-[9px] font-black uppercase transition-all duration-200">
               Oferta
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const MissingStickerPlaceholder = ({ number, name, country }: { key?: React.Key, number: string, name?: string, country?: string }) => (
  <div className="aspect-[3/4] rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center p-4 bg-slate-50/50 dark:bg-slate-900/20 hover:bg-slate-100/60 dark:hover:bg-slate-800/40 transition-all cursor-pointer group">
    <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform border border-slate-200/50 dark:border-slate-700/50">
      <Sparkles size={24} className="text-slate-450 dark:text-slate-500" />
    </div>
    <span className="text-xs font-mono font-bold text-muted-foreground mb-1">{number}</span>
    {name && <span className="text-[10px] text-center font-medium text-muted-foreground uppercase tracking-tight truncate w-full">{name}</span>}
    {country && <span className="text-[9px] text-muted-foreground/85 mt-0.5 truncate w-full text-center">{country}</span>}
  </div>
);
