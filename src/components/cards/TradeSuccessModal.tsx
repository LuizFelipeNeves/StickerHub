import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  Dialog, 
  DialogContent 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';

interface TradeSuccessModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const TradeSuccessModal = ({ open, onOpenChange }: TradeSuccessModalProps) => {
  const { t } = useApp();
  const navigate = useNavigate();

  const handleViewAlbum = () => {
    onOpenChange(false);
    navigate('/album');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md w-[92vw] bg-card text-card-foreground border border-border p-8 rounded-2xl shadow-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="py-6 flex flex-col items-center justify-center space-y-6 text-center font-sans"
        >
          <motion.div 
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.6 }}
            className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-500"
          >
            <CheckCircle2 size={48} />
          </motion.div>
          
          <div className="space-y-2">
            <h3 className="text-2xl font-black font-display uppercase italic text-foreground">
              {t('trade.successTitle')}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {t('trade.successMessage')}
            </p>
          </div>

          <div className="flex gap-3 pt-4 w-full">
            <Button 
              variant="outline"
              className="flex-1 h-11 border-border text-foreground hover:bg-slate-100 dark:hover:bg-slate-800/50 font-bold rounded-lg"
              onClick={() => onOpenChange(false)}
            >
              {t('trade.successClose')}
            </Button>
            <Button 
              className="flex-1 h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-lg shadow-lg"
              onClick={handleViewAlbum}
            >
              {t('trade.successAction')}
            </Button>
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};
