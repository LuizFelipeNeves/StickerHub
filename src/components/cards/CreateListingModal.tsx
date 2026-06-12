import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Dialog, 
  DialogContent, 
  DialogTitle, 
  DialogDescription
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { 
  Sparkles, 
  DollarSign, 
  CheckCircle2, 
  Image as ImageIcon,
  Tag
} from 'lucide-react';

interface CreateListingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CreateListingModal = ({ open, onOpenChange }: CreateListingModalProps) => {
  const { stickers, createListing, t } = useApp();

  const ownedStickers = stickers.filter(s => s.isOwned);
  
  const [selectedStickerId, setSelectedStickerId] = useState<string>(ownedStickers[0]?.id || '');
  const [price, setPrice] = useState<string>('45.00');
  const [condition, setCondition] = useState<'Mint' | 'Good' | 'Used'>('Mint');
  const [isSuccess, setIsSuccess] = useState(false);

  const selectedSticker = stickers.find(s => s.id === selectedStickerId) || ownedStickers[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSticker) return;
    
    const numPrice = parseFloat(price);
    if (isNaN(numPrice) || numPrice <= 0) return;

    createListing(selectedSticker.id, numPrice, condition);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onOpenChange(false);
    }, 1500);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl w-[94vw] bg-card text-card-foreground border border-border p-5 sm:p-7 rounded-3xl max-h-[92vh] overflow-y-auto scroll-area shadow-2xl">
        
        {isSuccess ? (
          <div className="py-12 flex flex-col items-center justify-center space-y-4 text-center font-sans">
            <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center text-secondary animate-bounce">
              <CheckCircle2 size={36} />
            </div>
            <h3 className="text-xl font-black font-display uppercase italic text-foreground">{t('market.newListingTitle')}</h3>
            <p className="text-muted-foreground text-xs">{t('market.listingSuccess')}</p>
          </div>
        ) : (
          <div className="space-y-4 font-sans">
            <div>
              <span className="text-[9px] font-black tracking-widest text-primary uppercase block mb-1">{t('market.marketplace')}</span>
              <DialogTitle className="text-xl sm:text-2xl font-black font-display uppercase italic text-foreground leading-none">
                {t('market.newListingTitle')}
              </DialogTitle>
              <DialogDescription className="text-muted-foreground text-xs mt-1">
                {t('market.newListingDesc')}
              </DialogDescription>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[1fr_1.15fr] gap-5">
              <div className="rounded-2xl border border-border bg-slate-100/50 dark:bg-slate-900/40 p-4 flex flex-col justify-between min-h-[280px]">
                {selectedSticker ? (
                  <div className="space-y-4">
                    <div className="relative aspect-[3/4] max-h-64 mx-auto overflow-hidden rounded-2xl border border-border bg-card">
                      <img src={selectedSticker.imageUrl} alt={selectedSticker.name} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">{selectedSticker.number}</Badge>
                        <Badge variant="outline">{selectedSticker.rarity === 'Legendary' ? t('catalog.rarityLegendary') : selectedSticker.rarity === 'Rare' ? t('catalog.rarityRare') : t('catalog.rarityCommon')}</Badge>
                      </div>
                      <h3 className="text-lg font-black text-foreground leading-tight">{selectedSticker.name}</h3>
                      <p className="text-xs text-muted-foreground">{selectedSticker.country} · {t('details.marketVal')}: ${selectedSticker.marketPrice.toFixed(2)}</p>
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center text-muted-foreground">
                    <ImageIcon size={36} className="mb-3" />
                    <p className="text-xs font-bold">{t('market.noOwnedStickers')}</p>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black uppercase text-muted-foreground tracking-wider">{t('market.selectSticker')}</label>
                    <Select value={selectedStickerId} onValueChange={setSelectedStickerId}>
                      <SelectTrigger className="bg-card border-border h-11 text-foreground rounded-xl text-xs">
                        <SelectValue placeholder={t('market.selectSticker')} />
                      </SelectTrigger>
                      <SelectContent className="bg-card border border-border text-foreground max-h-[220px] rounded-xl">
                        {ownedStickers.map(s => (
                          <SelectItem key={s.id} value={s.id}>
                            {s.name} ({s.number}) - x{s.quantity}
                          </SelectItem>
                        ))}
                        {ownedStickers.length === 0 && (
                          <SelectItem value="" disabled>{t('market.noCardsAvailable')}</SelectItem>
                        )}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black uppercase text-muted-foreground tracking-wider">{t('market.askingPrice')}</label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-primary" size={16} />
                      <Input
                        type="number"
                        name="listing-price"
                        inputMode="decimal"
                        autoComplete="off"
                        step="0.01"
                        min="0.10"
                        className="pl-9 bg-card border-border h-11 text-foreground font-mono rounded-xl text-xs"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                      />
                    </div>
                    {selectedSticker && (
                      <span className="text-[9px] text-muted-foreground block">{t('details.marketVal')}: ${selectedSticker.marketPrice.toFixed(2)}</span>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black uppercase text-muted-foreground tracking-wider">{t('market.itemCondition')}</label>
                    <Select value={condition} onValueChange={(v: any) => setCondition(v)}>
                      <SelectTrigger className="bg-card border-border h-11 text-foreground rounded-xl text-xs">
                        <SelectValue placeholder={t('market.itemCondition')} />
                      </SelectTrigger>
                      <SelectContent className="bg-card border border-border text-foreground rounded-xl">
                        <SelectItem value="Mint">{t('market.conditionMint')}</SelectItem>
                        <SelectItem value="Good">{t('market.conditionGood')}</SelectItem>
                        <SelectItem value="Used">{t('market.conditionUsed')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex gap-2 pt-3 border-t border-border">
                    <Button
                      type="button"
                      variant="ghost"
                      className="flex-1 h-11 uppercase text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800 border border-border text-foreground rounded-xl"
                      onClick={() => onOpenChange(false)}
                    >
                      {t('market.cancel')}
                    </Button>
                    <Button
                      type="submit"
                      className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase italic h-11 rounded-xl gap-2 shadow-lg"
                      disabled={!selectedStickerId}
                    >
                      <Tag size={14} /> {t('market.publish')}
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

      </DialogContent>
    </Dialog>
  );
};
