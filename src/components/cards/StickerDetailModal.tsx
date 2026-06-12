import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { 
  Trophy, 
  TrendingUp, 
  Plus, 
  Minus, 
  Heart,
  ShoppingCart
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export const StickerDetailModal = () => {
  const { selectedSticker, setSelectedSticker, stickers, wishlistIds, toggleWishlist, changeQuantity, t } = useApp();

  if (!selectedSticker) return null;

  const liveSticker = stickers.find(s => s.id === selectedSticker.id) || selectedSticker;
  const isLegendary = liveSticker.rarity === 'Legendary';
  const isRare = liveSticker.rarity === 'Rare';

  const rarityGlow = isLegendary 
    ? "shadow-[0_0_40px_rgba(234,179,8,0.25)] ring-2 ring-yellow-500/50" 
    : isRare 
      ? "shadow-[0_0_24px_rgba(59,130,246,0.2)] ring-1 ring-blue-500/30"
      : "shadow-xl border-white/10";

  const priceHistory = [
    { name: 'Jan', price: liveSticker.marketPrice * 0.8 },
    { name: 'Feb', price: liveSticker.marketPrice * 0.9 },
    { name: 'Mar', price: liveSticker.marketPrice * 0.85 },
    { name: 'Apr', price: liveSticker.marketPrice * 0.95 },
    { name: 'May', price: liveSticker.marketPrice * 1.05 },
    { name: 'Jun', price: liveSticker.marketPrice },
  ];

  return (
    <Dialog open={!!selectedSticker} onOpenChange={(open) => { if (!open) setSelectedSticker(null); }}>
      <DialogContent className="max-w-2xl w-[92vw] sm:w-full bg-zinc-950/95 dark:bg-black/95 backdrop-blur-2xl border border-zinc-800 p-5 sm:p-8 rounded-3xl text-white max-h-[92vh] overflow-y-auto scroll-area select-none shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center font-sans">
          <div className="flex flex-col items-center justify-center">
            <div className={cn(
               "relative aspect-[3/4] w-full max-w-[200px] sm:max-w-[240px] rounded-2xl overflow-hidden bg-gradient-to-b transition-all duration-300",
               isLegendary ? "from-yellow-500/30 via-zinc-950 to-zinc-950" : isRare ? "from-blue-500/30 via-zinc-950 to-zinc-950" : "from-zinc-700/30 via-zinc-950 to-zinc-950",
               rarityGlow
            )}>
              <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-tr from-white/10 via-transparent to-transparent opacity-40 animate-pulse" />

              <div className="absolute top-3 right-3 z-30">
                <Badge className={cn(
                  "text-[9px] font-black uppercase tracking-widest px-2.5 py-0.5 border",
                  isLegendary ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/40" : 
                  isRare ? "bg-blue-500/20 text-blue-400 border-blue-500/40" : 
                  "bg-zinc-800/80 text-zinc-400 border-white/10"
                )}>
                  {liveSticker.rarity === 'Legendary' ? t('catalog.rarityLegendary') : liveSticker.rarity === 'Rare' ? t('catalog.rarityRare') : t('catalog.rarityCommon')}
                </Badge>
              </div>

              {isLegendary && (
                <div className="absolute inset-0 z-10 pointer-events-none opacity-80 mix-blend-overlay">
                  <div className="w-full h-full bg-[radial-gradient(circle_at_50%_120%,rgba(234,179,8,0.4),transparent_50%)] animate-pulse" />
                </div>
              )}

              <div className="absolute inset-x-4 inset-y-4 z-10 flex flex-col">
                <div className="relative h-[65%] w-full rounded-xl overflow-hidden border border-white/10 bg-zinc-900/60 flex items-center justify-center">
                  <img 
                    src={liveSticker.imageUrl} 
                    alt={liveSticker.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.03] to-transparent pointer-events-none bg-[size:100%_4px]" />
                </div>

                <div className="flex-1 mt-3 flex flex-col justify-between">
                  <div>
                    <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest leading-none">
                      {liveSticker.country} • {liveSticker.category}
                    </span>
                    <h3 className="text-sm sm:text-base font-black font-display uppercase italic tracking-tighter text-white leading-tight mt-0.5 truncate">
                      {liveSticker.name}
                    </h3>
                    {liveSticker.position && (
                      <p className="text-[9px] text-gray-400 text-left uppercase font-bold tracking-tight">
                        {t('details.position')}: {liveSticker.position}
                      </p>
                    )}
                  </div>

                  <div className="flex justify-between items-end border-t border-white/5 pt-1.5 mt-1">
                    <div>
                      <span className="text-[7px] text-gray-500 uppercase font-black tracking-widest block">{t('details.stickerId')}</span>
                      <span className="text-[10px] font-mono font-bold text-primary">{liveSticker.number}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[7px] text-gray-500 uppercase font-black tracking-widest block">{t('details.marketVal').toUpperCase()}</span>
                      <span className="text-[10px] font-bold text-white">${liveSticker.marketPrice.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 sm:space-y-6 flex flex-col justify-between h-full min-w-0">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[9px] font-black bg-primary/20 text-primary border border-primary/20 px-2 py-0.5 rounded-full tracking-widest uppercase">
                  No. {liveSticker.number}
                </span>
                <span className="text-[10px] text-gray-400 font-bold uppercase">{liveSticker.category === 'Player' ? t('catalog.categoryPlayer') : liveSticker.category === 'Stadium' ? t('catalog.categoryStadium') : liveSticker.category === 'Logo' ? t('catalog.categoryLogo') : t('catalog.categorySpecial')}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black font-display tracking-tight text-white uppercase italic leading-none truncate">
                {liveSticker.name}
              </h2>
              {liveSticker.position && (
                <p className="text-xs text-gray-400 mt-1 uppercase font-bold tracking-tight">
                  {t('details.teamPosition', { country: liveSticker.country, position: liveSticker.position })}
                </p>
              )}
            </div>

            <div className="bg-white/5 p-3 sm:p-4 rounded-2xl border border-white/10">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[9px] font-black uppercase text-gray-400 tracking-wider">{t('details.marketTrend')}</span>
                <span className="text-xs text-emerald-400 font-black flex items-center gap-1">
                  <TrendingUp size={12} /> +12.4%
                </span>
              </div>

              <div className="h-24 sm:h-28 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={priceHistory}>
                    <defs>
                      <linearGradient id="modalColor" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={isLegendary ? "#eab308" : "#3b82f6"} stopOpacity={0.2}/>
                        <stop offset="95%" stopColor={isLegendary ? "#eab308" : "#3b82f6"} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" stroke="#52525b" fontSize={9} tickLine={false} axisLine={false} />
                    <YAxis hide={true} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                      labelStyle={{ color: '#aaa', fontSize: 10 }}
                      itemStyle={{ color: '#fff', fontSize: 10 }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="price" 
                      stroke={isLegendary ? "#eab308" : "#3b82f6"} 
                      strokeWidth={2} 
                      fillOpacity={1} 
                      fill="url(#modalColor)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-2xl border border-white/10">
                <div>
                  <span className="text-[9px] font-black uppercase tracking-wider text-gray-400 block">{t('details.quickAction')}</span>
                  <span className={cn(
                    "text-xs sm:text-sm font-black uppercase italic tracking-tight block mt-0.5",
                    liveSticker.isOwned ? "text-emerald-400" : "text-gray-400"
                  )}>
                    {liveSticker.isOwned ? t('details.ownedCount').replace('{count}', liveSticker.quantity.toString()) : t('details.missing')}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="h-9 w-9 rounded-xl bg-white/5 border-white/10 hover:bg-white/10 text-white"
                    onClick={() => changeQuantity(liveSticker.id, -1)}
                    disabled={liveSticker.quantity <= 0}
                  >
                    <Minus size={14} />
                  </Button>
                  <span className="text-base font-black italic px-1.5">{liveSticker.quantity}</span>
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="h-9 w-9 rounded-xl bg-white/5 border-white/10 hover:bg-white/10 text-white"
                    onClick={() => changeQuantity(liveSticker.id, 1)}
                  >
                    <Plus size={14} />
                  </Button>
                </div>
              </div>

              <div className="flex gap-2">
                <Button 
                  className="flex-1 bg-white hover:bg-gray-250 text-black font-black uppercase italic py-5 sm:py-6 rounded-2xl gap-2 shadow-lg text-xs"
                  onClick={() => changeQuantity(liveSticker.id, 1)}
                >
                  <ShoppingCart size={14} /> {t('details.buyCopy')}
                </Button>
                <Button 
                  variant="outline" 
                  className="bg-white/5 border-white/10 hover:bg-white/10 text-white font-black uppercase italic py-5 sm:py-6 px-3.5 sm:px-4 rounded-2xl"
                  title={wishlistIds.includes(liveSticker.id) ? t('details.wishlistRemove') : t('details.wishlistAdd')}
                  aria-label={wishlistIds.includes(liveSticker.id) ? t('details.wishlistRemove') : t('details.wishlistAdd')}
                  onClick={() => toggleWishlist(liveSticker.id)}
                >
                  <Heart size={16} className={cn("transition-colors", wishlistIds.includes(liveSticker.id) ? "fill-red-500 text-red-500" : "fill-transparent text-zinc-500 hover:text-red-500")} />
                </Button>
              </div>
            </div>

          </div>

        </div>
      </DialogContent>
    </Dialog>
  );
};
