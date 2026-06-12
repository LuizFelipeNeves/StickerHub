import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { 
  ShoppingCart, 
  Tag, 
  ArrowUpDown, 
  Plus, 
  CheckCircle2, 
  History,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { CreateListingModal } from '../components/cards/CreateListingModal';

const Marketplace = () => {
  const { listings, buyListing, setSelectedSticker, wishlistIds, t, activeAlbumId, albums } = useApp();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [successIndicator, setSuccessIndicator] = useState<string | null>(null);
  const [browseFilter, setBrowseFilter] = useState<'all' | 'wishlist'>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'price-low' | 'price-high' | 'rarity'>('recent');

  const handleBuy = (listingId: string, stickerName: string) => {
    buyListing(listingId);
    setSuccessIndicator(stickerName);
    setTimeout(() => {
      setSuccessIndicator(null);
    }, 3000);
  };

  // Filter listings based on active album
  let displayListings = listings.filter(l => !l.albumId || l.albumId === activeAlbumId);

  // Filter listings based on wishlist selection
  if (browseFilter === 'wishlist') {
    displayListings = displayListings.filter(l => wishlistIds.includes(l.sticker.id));
  }

  // Sort listings based on selection
  if (sortBy === 'price-low') {
    displayListings.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    displayListings.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rarity') {
    const rarityMap: Record<string, number> = { Legendary: 3, Rare: 2, Common: 1 };
    displayListings.sort((a, b) => (rarityMap[b.sticker.rarity] || 0) - (rarityMap[a.sticker.rarity] || 0));
  }

  const sortLabelMap = {
    'recent': t('market.sortRecent'),
    'price-low': t('market.sortPriceLow'),
    'price-high': t('market.sortPriceHigh'),
    'rarity': t('market.sortRarity')
  };

  const activeAlbum = albums.find(a => a.id === activeAlbumId) || albums[0];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="p-6 lg:p-10 space-y-10 max-w-7xl mx-auto"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="space-y-1">
          <div className="text-[10px] font-black uppercase text-primary tracking-widest flex items-center gap-1">
            <span>Álbum: {activeAlbum?.name}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold font-display flex items-center gap-3 text-foreground leading-tight">
             <ShoppingCart className="text-primary" size={36} />
             {t('market.title')}
          </h1>
          <p className="text-muted-foreground text-sm">{t('market.subtitle')}</p>
        </div>
        
        <div className="flex flex-wrap gap-3 font-sans shrink-0">
           <Button variant="outline" className="h-12 px-6 gap-2 bg-card text-foreground border-border hover:bg-slate-100 dark:hover:bg-slate-800 shadow-sm" disabled>
              <History size={18} /> {t('market.orderHistory')}
           </Button>
           <Button 
             className="h-12 px-8 gap-2 bg-primary hover:bg-primary/95 text-primary-foreground font-bold shadow-lg shadow-primary/20 rounded-xl"
             onClick={() => setIsCreateModalOpen(true)}
           >
              <Plus size={18} /> {t('market.createListing')}
           </Button>
        </div>
      </div>

      {successIndicator && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }} 
          exit={{ opacity: 0 }}
          className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-xl flex items-center gap-2 text-sm font-bold"
        >
          <CheckCircle2 size={18} /> {t('market.successBuy', { name: successIndicator })}
        </motion.div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        {/* Market Filters / Sidebar */}
        <div className="xl:col-span-1 space-y-6">
           <Card className="glass-card bg-card border-border">
              <CardContent className="p-6 space-y-6 font-sans">
                  <div className="space-y-4">
                     <h3 className="font-bold font-display text-lg uppercase tracking-wider text-primary">{t('market.browseOptions')}</h3>
                     <div className="space-y-2">
                        <Button 
                          variant="ghost" 
                          className={`w-full justify-start h-11 rounded-xl transition-all ${browseFilter === 'all' ? 'bg-primary/10 text-primary font-bold shadow-sm' : 'text-foreground hover:text-foreground hover:bg-slate-100 dark:hover:bg-slate-800/50'}`}
                          onClick={() => setBrowseFilter('all')}
                        >
                           {t('market.allListings')}
                        </Button>
                        <Button 
                          variant="ghost" 
                          className={`w-full justify-start h-11 rounded-xl transition-all ${browseFilter === 'wishlist' ? 'bg-primary/10 text-primary font-bold shadow-sm' : 'text-foreground hover:text-foreground hover:bg-slate-100 dark:hover:bg-slate-800/50'}`}
                          onClick={() => setBrowseFilter('wishlist')}
                        >
                           {t('market.wishlistMatches').replace('{count}', listings.filter(l => (!l.albumId || l.albumId === activeAlbumId) && wishlistIds.includes(l.sticker.id)).length.toString())}
                        </Button>
                     </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                     <h3 className="font-bold font-display text-sm mb-4 uppercase tracking-widest text-muted-foreground">{t('market.quickSort')}</h3>
                     <div className="grid grid-cols-2 gap-2">
                        <Button 
                          variant={sortBy === 'price-low' ? 'default' : 'outline'} 
                          size="sm" 
                          className={`text-[11px] h-9 rounded-xl ${sortBy === 'price-low' ? 'bg-primary text-white shadow-sm' : 'bg-slate-50 dark:bg-slate-800 border-border text-foreground hover:bg-slate-100 dark:hover:bg-slate-700'}`}
                          onClick={() => setSortBy('price-low')}
                        >
                          {t('market.sortPriceLow')}
                        </Button>
                        <Button 
                          variant={sortBy === 'price-high' ? 'default' : 'outline'} 
                          size="sm" 
                          className={`text-[11px] h-9 rounded-xl ${sortBy === 'price-high' ? 'bg-primary text-white shadow-sm' : 'bg-slate-50 dark:bg-slate-800 border-border text-foreground hover:bg-slate-100 dark:hover:bg-slate-700'}`}
                          onClick={() => setSortBy('price-high')}
                        >
                          {t('market.sortPriceHigh')}
                        </Button>
                        <Button 
                          variant={sortBy === 'rarity' ? 'default' : 'outline'} 
                          size="sm" 
                          className={`text-[11px] h-9 rounded-xl ${sortBy === 'rarity' ? 'bg-primary text-white shadow-sm' : 'bg-slate-50 dark:bg-slate-800 border-border text-foreground hover:bg-slate-100 dark:hover:bg-slate-700'}`}
                          onClick={() => setSortBy('rarity')}
                        >
                          {t('market.sortRarity')}
                        </Button>
                        <Button 
                          variant={sortBy === 'recent' ? 'default' : 'outline'} 
                          size="sm" 
                          className={`text-[11px] h-9 rounded-xl ${sortBy === 'recent' ? 'bg-primary text-white shadow-sm' : 'bg-slate-50 dark:bg-slate-800 border-border text-foreground hover:bg-slate-100 dark:hover:bg-slate-700'}`}
                          onClick={() => setSortBy('recent')}
                        >
                          {t('market.sortRecent')}
                        </Button>
                     </div>
                  </div>

                  <div className="p-4 rounded-xl bg-primary/5 dark:bg-primary/15 border border-primary/20 space-y-3">
                     <div className="flex items-center gap-2 text-primary">
                        <AlertCircle size={16} />
                        <span className="text-xs font-bold uppercase tracking-wider">{t('market.safety')}</span>
                     </div>
                     <p className="text-[10px] text-muted-foreground leading-relaxed font-semibold">
                        {t('market.safetyDesc')}
                     </p>
                  </div>
              </CardContent>
           </Card>
        </div>

        {/* Listings Grid */}
        <div className="xl:col-span-3 space-y-6">
           <div className="flex items-center justify-between mb-4 text-foreground font-sans">
              <h2 className="text-xl font-bold font-display text-foreground">{t('market.showingListings').replace('{type}', browseFilter === 'wishlist' ? t('market.wishlistMatchesTitle') : t('market.activeListings'))}</h2>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                 <ArrowUpDown size={14} /> 
                 <span>{t('market.sortLabel').replace('{label}', sortLabelMap[sortBy])}</span>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
              {displayListings.map((listing) => (
                <motion.div
                  key={listing.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  className="group"
                >
                  <Card className="glass-card transition-all duration-300 hover:border-primary/45 hover:shadow-xl bg-card border-border">
                    <CardContent className="p-0">
                       <div className="flex p-5 gap-6">
                          {/* Sticker Preview */}
                          <div 
                            className="w-24 aspect-[3/4] rounded-lg overflow-hidden shrink-0 border border-border shadow-md cursor-pointer hover:opacity-90 transition-opacity"
                            onClick={() => setSelectedSticker(listing.sticker)}
                          >
                             <img 
                               src={listing.sticker.imageUrl} 
                               className="w-full h-full object-cover" 
                               referrerPolicy="no-referrer"
                               alt={listing.sticker.name}
                             />
                          </div>

                          {/* Info */}
                          <div className="flex-1 flex flex-col justify-between">
                             <div className="space-y-1">
                                <div className="flex items-center justify-between gap-1.5">
                                   <h3 
                                     className="font-bold font-display text-lg tracking-tight truncate text-foreground hover:text-primary cursor-pointer leading-tight"
                                     onClick={() => setSelectedSticker(listing.sticker)}
                                   >
                                     {listing.sticker.name}
                                   </h3>
                                   <Badge className="bg-primary/10 text-primary border-primary/20 shrink-0">{listing.sticker.rarity}</Badge>
                                </div>
                                <p className="text-xs text-muted-foreground flex flex-wrap items-center gap-1 font-medium">
                                   {listing.sticker.country} • #{listing.sticker.number} • <span className="text-emerald-500 font-bold uppercase">{listing.condition}</span>
                                </p>
                             </div>

                             <div className="flex items-center gap-3 pt-3 border-t border-border mt-2">
                                <Avatar className="h-8 w-8 border border-border">
                                   <AvatarImage src={listing.seller.avatar} />
                                   <AvatarFallback>S</AvatarFallback>
                                </Avatar>
                                <div className="min-w-0">
                                   <p className="text-[11px] font-bold text-foreground truncate">{listing.seller.name}</p>
                                   <div className="flex items-center gap-1">
                                      <div className="flex">
                                        {[1,2,3,4,5].map(s => <div key={s} className={`w-2 h-2 rounded-full mr-0.5 ${s <= listing.seller.reputation ? 'bg-amber-400' : 'bg-slate-200 dark:bg-slate-700'}`} />)}
                                      </div>
                                      <span className="text-[10px] text-muted-foreground">{listing.seller.reputation} reps</span>
                                   </div>
                                </div>
                                <div className="ml-auto text-right shrink-0">
                                   <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-0.5 font-bold">{t('market.price')}</p>
                                   <p className="text-lg font-black text-foreground leading-none">${listing.price.toFixed(2)}</p>
                                </div>
                             </div>
                          </div>
                       </div>
                       
                       <div className="bg-slate-50/50 dark:bg-slate-900/30 px-5 py-4 flex items-center justify-between border-t border-border">
                          <span className="text-[10px] text-muted-foreground uppercase flex items-center gap-1">
                             <Tag size={12} /> {t('market.posted').replace('{date}', listing.createdAt)}
                          </span>
                          <div className="flex gap-2">
                             <Button 
                               variant="ghost" 
                               size="sm" 
                               className="text-xs h-9 text-foreground font-bold bg-card hover:bg-slate-100 dark:hover:bg-slate-800 border border-border shadow-sm rounded-xl"
                               onClick={() => setSelectedSticker(listing.sticker)}
                             >
                               {t('market.viewDetails')}
                             </Button>
                             <Button 
                               size="sm" 
                               className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold h-9 px-6 gap-2 shadow-sm rounded-xl"
                               onClick={() => handleBuy(listing.id, listing.sticker.name)}
                             >
                                <ShoppingCart size={14} /> Buy Now
                             </Button>
                          </div>
                       </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}

              {displayListings.length === 0 && (
                <div className="col-span-full py-20 text-center space-y-4">
                  <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 border border-border rounded-full flex items-center justify-center mx-auto text-slate-400">
                    <AlertCircle size={32} />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground text-lg">{t('market.noListings')}</h3>
                    <p className="text-muted-foreground text-xs mt-1">{t('market.noListingsSub')}</p>
                  </div>
                </div>
              )}
           </div>
        </div>
      </div>

      <CreateListingModal open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen} />
    </motion.div>
  );
};

export default Marketplace;
