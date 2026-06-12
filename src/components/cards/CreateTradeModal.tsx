import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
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
  ArrowLeftRight, 
  CheckCircle2, 
  Plus
} from 'lucide-react';

interface CreateTradeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CreateTradeModal = ({ open, onOpenChange }: CreateTradeModalProps) => {
  const { stickers, createTradeProposal, t } = useApp();
  
  const ownedStickers = stickers.filter(s => s.isOwned);
  const unownedStickers = stickers.filter(s => !s.isOwned);

  const [offeredId, setOfferedId] = useState<string>(ownedStickers[0]?.id || '');
  const [requestedId, setRequestedId] = useState<string>(unownedStickers[0]?.id || '');
  const [partnerName, setPartnerName] = useState<string>('NeymarFan99');
  const [isSuccess, setIsSuccess] = useState(false);

  const offeredSticker = stickers.find(s => s.id === offeredId);
  const requestedSticker = stickers.find(s => s.id === requestedId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!offeredSticker || !requestedSticker) return;

    createTradeProposal([offeredSticker.id], [requestedSticker.id], partnerName);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onOpenChange(false);
    }, 1500);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm w-[92vw] bg-card text-card-foreground border border-border p-4 sm:p-6 rounded-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        
        {isSuccess ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="py-12 flex flex-col items-center justify-center space-y-4 text-center font-sans"
          >
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.6 }}
              className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-500"
            >
              <CheckCircle2 size={36} />
            </motion.div>
            <div className="space-y-1">
              <h3 className="text-lg font-black font-display uppercase italic text-foreground">{t('trade.successTitle')}</h3>
              <p className="text-muted-foreground text-xs leading-relaxed">{t('trade.successMessage')}</p>
            </div>
          </motion.div>
        ) : (
          <div className="space-y-4 font-sans">
            <div>
              <span className="text-[9px] font-black tracking-widest text-primary uppercase block mb-1">{t('trade.createProposal').toUpperCase()}</span>
              <DialogTitle className="text-lg font-black font-display uppercase italic text-foreground leading-none">
                {t('trade.createProposal')}
              </DialogTitle>
              <DialogDescription className="text-muted-foreground text-xs mt-1">
                {t('trade.hubSubtitle')}
              </DialogDescription>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-1 gap-3 items-center">
                <div className="p-3 bg-slate-100/50 dark:bg-slate-800/40 border border-border rounded-xl space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[8px] font-black uppercase text-muted-foreground tracking-wider">{t('trade.offers').toUpperCase()}</span>
                    <Badge variant="outline" className="text-[7px] border-primary/20 text-primary bg-primary/5">{t('trade.give')}</Badge>
                  </div>
                  <Select value={offeredId} onValueChange={setOfferedId}>
                    <SelectTrigger className="bg-card border-border h-10 text-foreground rounded-lg text-xs">
                      <SelectValue placeholder={t('trade.selectRepeatedSticker')} />
                    </SelectTrigger>
                    <SelectContent className="bg-card border border-border text-foreground max-h-[160px] rounded-lg">
                      {ownedStickers.map(s => (
                        <SelectItem key={s.id} value={s.id} className="text-xs">{s.name} ({s.number})</SelectItem>
                      ))}
                      {ownedStickers.length === 0 && (
                        <SelectItem value="" disabled>{t('market.noCardsAvailable')}</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex justify-center items-center py-0.5">
                  <div className="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 border border-border flex items-center justify-center text-primary">
                    <ArrowLeftRight size={12} className="rotate-90 md:rotate-0" />
                  </div>
                </div>

                <div className="p-3 bg-slate-100/50 dark:bg-slate-800/40 border border-border rounded-xl space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[8px] font-black uppercase text-muted-foreground tracking-wider">{t('trade.requests').toUpperCase()}</span>
                    <Badge variant="outline" className="text-[7px] border-secondary/20 text-secondary bg-secondary/5">{t('trade.receive')}</Badge>
                  </div>
                  <Select value={requestedId} onValueChange={setRequestedId}>
                    <SelectTrigger className="bg-card border-border h-10 text-foreground rounded-lg text-xs">
                      <SelectValue placeholder={t('trade.selectMissingSticker')} />
                    </SelectTrigger>
                    <SelectContent className="bg-card border border-border text-foreground max-h-[160px] rounded-lg">
                      {unownedStickers.map(s => (
                        <SelectItem key={s.id} value={s.id} className="text-xs">{s.name} ({s.number})</SelectItem>
                      ))}
                      {unownedStickers.length === 0 && (
                        <SelectItem value="" disabled>{t('market.noCardsAvailable')}</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>

              </div>

              <div className="space-y-3 pt-1">
                <div className="space-y-1">
                  <label className="text-[8px] font-black uppercase text-muted-foreground tracking-wider">{t('trade.partnerName')}</label>
                  <Input 
                    name="trade-partner"
                    autoComplete="off"
                    placeholder={t('trade.partnerPlaceholder')} 
                    className="bg-card border-border h-10 text-foreground rounded-lg text-xs"
                    value={partnerName}
                    onChange={(e) => setPartnerName(e.target.value)}
                    required
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-border">
                  <Button 
                    type="button" 
                    variant="ghost" 
                    className="h-9 px-4 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800 text-foreground rounded-lg border border-border"
                    onClick={() => onOpenChange(false)}
                  >
                    {t('market.cancel')}
                  </Button>
                  <Button 
                    type="submit" 
                    className="h-9 px-5 bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase italic rounded-lg shadow-lg"
                    disabled={!offeredId || !requestedId}
                  >
                    {t('trade.sendProposal')}
                  </Button>
                </div>
              </div>

            </form>
          </div>
        )}

      </DialogContent>
    </Dialog>
  );
};
