import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { StickerCard } from '../components/cards/StickerCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { 
  Search, 
  Layout
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';

const Catalog = () => {
  const { stickers, setSelectedSticker, t } = useApp();
  const [search, setSearch] = useState('');
  const [rarityFilter, setRarityFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filteredStickers = stickers.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.country.toLowerCase().includes(search.toLowerCase()) || s.number.toLowerCase().includes(search.toLowerCase());
    const matchesRarity = rarityFilter === 'all' || s.rarity === rarityFilter;
    const matchesCategory = categoryFilter === 'all' || s.category === categoryFilter;
    return matchesSearch && matchesRarity && matchesCategory;
  });

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="p-6 lg:p-10 space-y-8 max-w-7xl mx-auto"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold font-display flex items-center gap-3 text-foreground">
             <Layout className="text-primary" size={32} />
             {t('catalog.title')}
          </h1>
          <p className="text-muted-foreground mt-1">{t('catalog.subtitle')}</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col xl:flex-row gap-4 p-4 rounded-xl bg-card border border-border shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input 
            placeholder={t('catalog.searchPlaceholder')} 
            className="pl-10 bg-slate-50/50 dark:bg-slate-900/50 border-border h-12 text-foreground focus:bg-card transition-all rounded-xl"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <Select onValueChange={setRarityFilter} defaultValue="all">
            <SelectTrigger className="w-[170px] bg-slate-50/50 dark:bg-slate-900/50 h-12 text-foreground border-border rounded-xl">
              <SelectValue placeholder={t('catalog.allRarities')} />
            </SelectTrigger>
            <SelectContent className="bg-card text-foreground border-border">
              <SelectItem value="all">{t('catalog.allRarities')}</SelectItem>
              <SelectItem value="Common">{t('catalog.rarityCommon')}</SelectItem>
              <SelectItem value="Rare">{t('catalog.rarityRare')}</SelectItem>
              <SelectItem value="Legendary">{t('catalog.rarityLegendary')}</SelectItem>
            </SelectContent>
          </Select>

          <Select onValueChange={setCategoryFilter} defaultValue="all">
            <SelectTrigger className="w-[170px] bg-slate-50/50 dark:bg-slate-900/50 h-12 text-foreground border-border rounded-xl">
              <SelectValue placeholder={t('catalog.allCategories')} />
            </SelectTrigger>
            <SelectContent className="bg-card text-foreground border-border">
              <SelectItem value="all">{t('catalog.allCategories')}</SelectItem>
              <SelectItem value="Player">{t('catalog.categoryPlayer')}</SelectItem>
              <SelectItem value="Stadium">{t('catalog.categoryStadium')}</SelectItem>
              <SelectItem value="Logo">{t('catalog.categoryLogo')}</SelectItem>
              <SelectItem value="Special">{t('catalog.categorySpecial')}</SelectItem>
            </SelectContent>
          </Select>

        </div>
      </div>

      {/* Results Info */}
      <div className="flex items-center justify-between py-2 border-b border-border text-muted-foreground">
         <span className="text-sm">
           {t('catalog.showing', { count: filteredStickers.length })}
         </span>
         <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-widest">
            <span className="flex items-center gap-1"><Badge variant="outline" className="text-[10px] bg-amber-100/80 text-amber-700 border-amber-200 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/50">{t('catalog.rarityLegendary')}</Badge></span>
            <span className="flex items-center gap-1"><Badge variant="outline" className="text-[10px] bg-emerald-100/80 text-emerald-700 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/50">{t('catalog.rarityRare')}</Badge></span>
         </div>
      </div>

      {/* Sticker Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 font-sans">
        {filteredStickers.map((sticker) => (
          <motion.div
            layout
            key={sticker.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            <StickerCard sticker={sticker} onClick={() => setSelectedSticker(sticker)} />
          </motion.div>
        ))}

        {filteredStickers.length === 0 && (
          <div className="col-span-full py-20 text-center space-y-4 font-sans">
             <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto text-slate-400 border border-border">
                <Search size={32} />
             </div>
             <div className="space-y-1">
                <h3 className="text-xl font-bold font-display text-foreground">{t('catalog.noStickers')}</h3>
                <p className="text-muted-foreground">{t('catalog.noStickersSub')}</p>
              </div>
             <Button variant="outline" className="text-foreground border-border hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl" onClick={() => {setSearch(''); setRarityFilter('all'); setCategoryFilter('all');}}>
               {t('catalog.clearFilters')}
             </Button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Catalog;
