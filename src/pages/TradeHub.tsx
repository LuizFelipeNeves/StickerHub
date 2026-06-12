import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { cn } from '@/lib/utils';
import { 
  Repeat, 
  ArrowLeftRight, 
  Check, 
  X, 
  UserPlus, 
  Zap, 
  ShieldCheck,
  History as HistoryIcon,
  MessageSquare
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { CreateTradeModal } from '../components/cards/CreateTradeModal';
import { TradeSuccessModal } from '../components/cards/TradeSuccessModal';

const TradeHub = () => {
  const { trades, acceptTrade, rejectTrade, setSelectedSticker, t, activeAlbumId, albums } = useApp();
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [filterType, setFilterType] = useState<'all' | 'pending' | 'accepted'>('all');

  const activeAlbum = albums.find(a => a.id === activeAlbumId) || albums[0];

  // Filter trades based on active album
  const albumTrades = trades.filter(trade => !trade.albumId || trade.albumId === activeAlbumId);

  const filteredTrades = albumTrades.filter(trade => {
    if (filterType === 'all') return true;
    if (filterType === 'pending') return trade.status === 'Pending';
    if (filterType === 'accepted') return trade.status === 'Accepted';
    return true;
  });

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="p-6 lg:p-10 space-y-10 max-w-7xl mx-auto"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="text-[10px] font-black uppercase text-primary tracking-widest">
            <span>Álbum: {activeAlbum?.name}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold font-display flex items-center gap-3 text-foreground leading-tight">
             <Repeat className="text-primary" size={36} />
             {t('trade.hubTitle')}
          </h1>
          <p className="text-muted-foreground text-sm font-medium">{t('trade.hubSubtitle')}</p>
        </div>
        <Button 
          className="h-12 px-8 bg-emerald-500 hover:bg-emerald-600 text-white font-bold gap-2 shadow-lg shadow-emerald-100 dark:shadow-none rounded-xl shrink-0"
          onClick={() => setIsTradeModalOpen(true)}
        >
           <UserPlus size={18} /> {t('trade.newProposal')}
        </Button>
      </div>

      {/* Top Banner Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-sans">
         <Card className="bg-gradient-to-br from-emerald-50/80 to-transparent dark:from-emerald-950/20 border-emerald-100/80 dark:border-emerald-900/30 shadow-md bg-card">
            <CardContent className="p-6 flex items-center gap-4">
               <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-650 dark:text-emerald-400">
                  <Check size={24} />
               </div>
               <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-widest leading-none mb-1">{t('trade.successfulTrades')}</p>
                  <p className="text-2xl font-black text-foreground">124</p>
               </div>
            </CardContent>
         </Card>
         <Card className="bg-gradient-to-br from-amber-50/80 to-transparent dark:from-amber-950/20 border-amber-100/80 dark:border-amber-900/30 shadow-md bg-card">
            <CardContent className="p-6 flex items-center gap-4">
               <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-950/50 flex items-center justify-center text-amber-650 dark:text-amber-400 animate-pulse">
                  <ShieldCheck size={24} />
               </div>
               <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-widest leading-none mb-1">{t('trade.globalRep')}</p>
                  <p className="text-2xl font-black text-foreground">4.8 / 5.0</p>
               </div>
            </CardContent>
         </Card>
         <Card className="bg-gradient-to-br from-blue-50/80 to-transparent dark:from-blue-950/20 border-blue-100/80 dark:border-blue-900/30 shadow-md bg-card">
            <CardContent className="p-6 flex items-center gap-4">
               <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-950/50 flex items-center justify-center text-primary">
                  <Zap size={24} />
               </div>
               <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-widest leading-none mb-1">{t('trade.activeDeals')}</p>
                  <p className="text-2xl font-black text-foreground">{albumTrades.filter(t => t.status === 'Pending').length}</p>
               </div>
            </CardContent>
         </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Main Trade Proposals */}
        <div className="xl:col-span-2 space-y-6">
           <div className="flex items-center justify-between border-b border-border pb-4 text-foreground font-sans">
              <h2 className="text-xl font-bold font-display text-foreground">{t('trade.activeOffers')}</h2>
              <div className="flex gap-2">
                  <Button 
                    variant="ghost" 
                    className={`text-xs h-8 font-bold ${filterType === 'all' ? 'text-primary underline underline-offset-4 font-extrabold' : 'text-muted-foreground hover:text-foreground hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                    onClick={() => setFilterType('all')}
                  >
                    {t('trade.all')} ({albumTrades.length})
                  </Button>
                  <Button 
                    variant="ghost" 
                    className={`text-xs h-8 font-bold ${filterType === 'pending' ? 'text-primary underline underline-offset-4 font-extrabold' : 'text-muted-foreground hover:text-foreground hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                    onClick={() => setFilterType('pending')}
                  >
                    {t('trade.pending')} ({albumTrades.filter(t => t.status === 'Pending').length})
                  </Button>
                  <Button 
                    variant="ghost" 
                    className={`text-xs h-8 font-bold ${filterType === 'accepted' ? 'text-primary underline underline-offset-4 font-extrabold' : 'text-muted-foreground hover:text-foreground hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                    onClick={() => setFilterType('accepted')}
                  >
                    {t('trade.accepted')} ({albumTrades.filter(t => t.status === 'Accepted').length})
                  </Button>
              </div>
           </div>

             <div className="space-y-6 font-sans">
               {filteredTrades.map((trade) => (
                 <Card key={trade.id} className="glass-card overflow-hidden bg-card hover:shadow-xl transition-all border-border duration-300">
                    <div className="bg-slate-50/50 dark:bg-slate-900/30 px-6 py-3 border-b border-border flex items-center justify-between text-foreground">
                       <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8 border border-border">
                             <AvatarImage src={trade.partner.avatar} />
                             <AvatarFallback>U</AvatarFallback>
                          </Avatar>
                          <p className="text-sm font-bold text-foreground">Trade with @{trade.partner.name}</p>
                          <Badge className={cn(
                            "text-[10px] uppercase px-2 py-0.5 border",
                            trade.status === 'Pending' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' :
                            trade.status === 'Accepted' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' :
                            'bg-red-500/10 text-red-500 border-red-500/20'
                          )}>
                            {trade.status}
                          </Badge>
                       </div>
                       <span className="text-[10px] text-muted-foreground">{trade.timestamp}</span>
                    </div>

                    <CardContent className="p-0 text-foreground">
                       <div className="grid grid-cols-1 md:grid-cols-[1fr,60px,1fr] items-center p-6 gap-8">
                          {/* Partner's Side (Offered to you) */}
                          <div className="space-y-4">
                             <h4 className="text-xs font-bold uppercase tracking-widest text-secondary flex items-center gap-2">
                                <ArrowLeftRight size={14} /> {t('trade.receive')}
                             </h4>
                             <div className="flex flex-wrap gap-4">
                                {trade.offeredItems.map(item => (
                                  <div key={item.id} className="w-20 space-y-2 text-center group" onClick={() => setSelectedSticker(item)}>
                                     <div className="aspect-[3/4] rounded-lg overflow-hidden border-2 border-amber-300/40 shadow-sm group-hover:border-amber-400 transition-all cursor-pointer hover:scale-105">
                                        <img src={item.imageUrl} className="w-full h-full object-cover" referrerPolicy="no-referrer" alt={item.name} />
                                     </div>
                                     <p className="text-[10px] font-semibold truncate text-foreground">{item.name}</p>
                                  </div>
                                ))}
                             </div>
                          </div>

                          {/* Arrow Center */}
                          <div className="hidden md:flex flex-col items-center justify-center gap-2">
                             <div className="w-10 h-10 rounded-full bg-accent/30 dark:bg-slate-800 flex items-center justify-center border border-border">
                                <Repeat size={20} className="text-primary" />
                             </div>
                             <div className="h-12 w-[2px] bg-gradient-to-b from-primary to-transparent" />
                          </div>

                          {/* Your Side (Requested from you) */}
                          <div className="space-y-4">
                             <h4 className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                                <ArrowLeftRight size={14} className="rotate-180" /> {t('trade.give')}
                             </h4>
                             <div className="flex flex-wrap gap-4">
                                {trade.requestedItems.map(item => (
                                  <div key={item.id} className="w-20 space-y-2 text-center group" onClick={() => setSelectedSticker(item)}>
                                     <div className="aspect-[3/4] rounded-lg overflow-hidden border-2 border-primary/20 shadow-sm group-hover:border-primary transition-all cursor-pointer hover:scale-105">
                                        <img src={item.imageUrl} className="w-full h-full object-cover" referrerPolicy="no-referrer" alt={item.name} />
                                     </div>
                                     <p className="text-[10px] font-semibold truncate text-foreground">{item.name}</p>
                                  </div>
                                ))}
                             </div>
                          </div>
                       </div>

                       <div className="bg-slate-50/50 dark:bg-slate-900/20 p-6 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-border">
                          <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
                             <Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground flex items-center gap-1.5">
                                <MessageSquare size={14} /> {t('trade.openChat')}
                             </Button>
                          </div>
                          
                          {trade.status === 'Pending' && (
                            <div className="flex gap-2 w-full md:w-auto">
                               <Button 
                                 variant="outline" 
                                 className="flex-1 md:flex-none border-red-200 dark:border-red-900 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 bg-card hover:text-red-700 gap-2 h-11 px-6 rounded-xl shadow-sm"
                                 onClick={() => rejectTrade(trade.id)}
                               >
                                  <X size={18} /> {t('trade.reject')}
                               </Button>
                               <Button 
                                 className="flex-1 md:flex-none bg-primary hover:bg-primary/90 text-primary-foreground font-bold gap-2 h-11 px-10 shadow-lg shadow-primary/20 rounded-xl"
                                 onClick={() => {
                                   acceptTrade(trade.id);
                                   setIsSuccessModalOpen(true);
                                 }}
                               >
                                  <Check size={18} /> {t('trade.accept')}
                               </Button>
                            </div>
                          )}
                       </div>
                    </CardContent>
                 </Card>
               ))}

               {filteredTrades.length === 0 && (
                 <div className="py-20 text-center text-muted-foreground text-xs bg-card border border-border rounded-2xl">
                   {t('trade.noTrades')}
                 </div>
               )}
            </div>
        </div>

        <div className="space-y-8 font-sans">
           <Card className="glass-card bg-card border-border">
              <CardHeader>
                 <CardTitle className="text-lg text-foreground font-display font-bold">{t('trade.insights')}</CardTitle>
                 <CardDescription>{t('trade.recommendations')}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                 <div className="p-4 rounded-xl bg-slate-100/50 dark:bg-slate-800/40 border border-border space-y-3">
                    <p className="text-sm font-bold text-foreground">{t('trade.popularDemands')}</p>
                    <div className="space-y-2">
                       <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground font-semibold">Lionel Messi (Gold)</span>
                          <span className="text-primary font-bold">{t('trade.highDemand')}</span>
                       </div>
                       <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground font-semibold">Lusail Stadium</span>
                          <span className="text-secondary font-bold">{t('trade.trending')}</span>
                       </div>
                    </div>
                 </div>

                 <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{t('trade.recentHistory')}</h4>
                    <div className="space-y-4">
                       {[1,2].map(i => (
                         <div key={i} className="flex gap-3 text-foreground">
                            <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 border border-border flex items-center justify-center text-muted-foreground shrink-0">
                               <HistoryIcon size={18} />
                            </div>
                            <div className="space-y-0.5 min-w-0">
                               <p className="text-xs font-bold text-foreground">{t('trade.completed')}</p>
                               <p className="text-[10px] text-muted-foreground font-medium truncate">{t('trade.exchangedWith', { count: 3, partner: '@StickerLover' })}</p>
                               <p className="text-[10px] text-primary">{t('trade.reputationGain', { count: 5 })}</p>
                            </div>
                         </div>
                       ))}
                    </div>
                 </div>
              </CardContent>
           </Card>
        </div>
      </div>

      <CreateTradeModal open={isTradeModalOpen} onOpenChange={setIsTradeModalOpen} />
      <TradeSuccessModal open={isSuccessModalOpen} onOpenChange={setIsSuccessModalOpen} />
    </motion.div>
  );
};

export default TradeHub;
