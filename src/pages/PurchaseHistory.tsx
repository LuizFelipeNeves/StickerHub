import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { ShoppingBag, Calendar } from 'lucide-react';

const PurchaseHistory = () => {
  const { user, t, albums } = useApp();

  if (user.purchaseHistory.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="p-6 lg:p-10 space-y-8 max-w-4xl mx-auto"
      >
        <div className="space-y-1">
          <div className="text-[10px] font-black uppercase text-primary tracking-widest mb-1.5 flex items-center gap-1.5">
            <ShoppingBag size={12} />
            <span>{t('history.purchases')}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold font-display text-foreground leading-tight">
            {t('history.purchases')}
          </h1>
        </div>

        <Card className="glass-card bg-card border-border">
          <CardContent className="p-12 text-center">
            <ShoppingBag size={32} className="mx-auto text-muted-foreground/50 mb-4" />
            <p className="text-sm font-semibold text-muted-foreground">
              {t('history.noPurchases')}
            </p>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  const getAlbumName = (albumId: string) => {
    return albums.find(a => a.id === albumId)?.name || 'Unknown Album';
  };

  const conditionColors = {
    'Mint': 'bg-emerald-100/50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 border-emerald-200/50',
    'Good': 'bg-blue-100/50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300 border-blue-200/50',
    'Used': 'bg-orange-100/50 dark:bg-orange-950/30 text-orange-700 dark:text-orange-300 border-orange-200/50'
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="p-6 lg:p-10 space-y-8 max-w-4xl mx-auto"
    >
      {/* Header */}
      <div className="space-y-1">
        <div className="text-[10px] font-black uppercase text-primary tracking-widest mb-1.5 flex items-center gap-1.5">
          <ShoppingBag size={12} />
          <span>{t('history.purchases')}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold font-display text-foreground leading-tight">
          {t('history.purchases')}
        </h1>
        <p className="text-muted-foreground text-sm mt-1">{t('history.purchasesSub')}</p>
      </div>

      {/* Purchase Items */}
      <div className="space-y-4">
        {user.purchaseHistory.map((purchase, idx) => (
          <motion.div
            key={purchase.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <Card className="glass-card bg-card border-border hover:border-primary/50 transition-all duration-300 overflow-hidden">
              <CardContent className="p-0">
                <div className="flex flex-col sm:flex-row gap-4 p-4">
                  {/* Sticker Image */}
                  <div className="w-full sm:w-24 h-32 sm:h-32 flex-shrink-0">
                    <img 
                      src={purchase.sticker.imageUrl} 
                      alt={purchase.sticker.name}
                      className="w-full h-full object-cover rounded-lg border border-border"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Sticker Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-foreground mb-1">
                        {purchase.sticker.name}
                      </h3>
                      <div className="flex flex-wrap gap-2 mb-2">
                        <Badge variant="outline" className="text-[10px]">
                          {purchase.sticker.number}
                        </Badge>
                        <Badge variant="outline" className="text-[10px]">
                          {purchase.sticker.rarity}
                        </Badge>
                        <Badge 
                          className={`text-[10px] font-bold border ${conditionColors[purchase.condition as keyof typeof conditionColors]}`}
                        >
                          {purchase.condition}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {t('history.purchasedAt', { date: new Date(purchase.purchasedAt).toLocaleDateString() })}
                      </p>
                    </div>

                    <p className="text-xs text-primary font-bold mt-2">
                      {getAlbumName(purchase.albumId)}
                    </p>
                  </div>

                  {/* Seller & Price */}
                  <div className="flex-shrink-0 flex flex-col items-end justify-between pt-4 sm:pt-0">
                    {/* Price */}
                    <div className="text-right">
                      <p className="text-2xl font-black text-primary">
                        ${purchase.price.toFixed(2)}
                      </p>
                    </div>

                    {/* Seller */}
                    <div className="flex items-center gap-2 mt-4 sm:mt-0">
                      <Avatar className="h-7 w-7 border border-border">
                        <AvatarImage src={purchase.seller.avatar} />
                        <AvatarFallback>U</AvatarFallback>
                      </Avatar>
                      <div className="text-right">
                        <p className="text-[10px] font-bold text-foreground">
                          {purchase.seller.name}
                        </p>
                        <p className="text-[9px] text-muted-foreground">
                          ⭐ {purchase.seller.reputation}/5
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Summary */}
      <Card className="glass-card bg-gradient-to-br from-primary/5 to-transparent dark:from-primary/10 border-primary/20 dark:border-primary/10">
        <CardContent className="p-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div>
              <p className="text-[10px] font-black uppercase text-muted-foreground tracking-wider mb-1">
                Total de Compras
              </p>
              <p className="text-2xl font-black text-foreground">
                {user.purchaseHistory.length}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase text-muted-foreground tracking-wider mb-1">
                Gasto Total
              </p>
              <p className="text-2xl font-black text-primary">
                ${user.purchaseHistory.reduce((sum, p) => sum + p.price, 0).toFixed(2)}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase text-muted-foreground tracking-wider mb-1">
                Preço Médio
              </p>
              <p className="text-2xl font-black text-foreground">
                ${(user.purchaseHistory.reduce((sum, p) => sum + p.price, 0) / user.purchaseHistory.length).toFixed(2)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default PurchaseHistory;
