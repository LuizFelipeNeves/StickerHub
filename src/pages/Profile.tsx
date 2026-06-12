import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';
import { 
  Trophy, 
  Star, 
  Calendar,
  Edit2,
  Repeat,
  CheckCircle2,
  MapPin,
  PlusCircle,
  Shield
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { StickerCard } from '../components/cards/StickerCard';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';

const Profile = () => {
  const { user, stickers, updateUserProfile, setSelectedSticker, t } = useApp();
  
  // State for Edit Profile Modal
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editName, setEditName] = useState(user.name);
  const [editLevel, setEditLevel] = useState(user.level.toString());
  const [editAvatar, setEditAvatar] = useState(user.avatar);
  const [isSuccess, setIsSuccess] = useState(false);

  // Legendary stickers filter from dynamic stickers state
  const legendaryStickers = stickers.filter(s => s.rarity === 'Legendary');
  
  // Showcase Room first 6 stickers
  const showcaseStickers = stickers.slice(0, 6);

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedLevel = parseInt(editLevel);
    if (!editName.trim()) return;

    updateUserProfile(
      editName, 
      editAvatar || 'https://avatar.iran.liara.run/public/33', 
      isNaN(parsedLevel) ? user.level : parsedLevel
    );

    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setIsEditOpen(false);
    }, 1200);
  };

  const collectionPercent = ((user.stats.uniqueOwned / user.stats.totalPossible) * 100).toFixed(1);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="p-6 lg:p-10 space-y-10 max-w-7xl mx-auto"
    >
      {/* Profile Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-border h-64">
         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=1920&h=600')] bg-cover bg-center mix-blend-overlay opacity-30" />
         <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
         
         <div className="absolute bottom-6 left-8 lg:left-12 flex flex-col md:flex-row md:items-end gap-6 z-20">
            <div className="relative shrink-0">
               <Avatar className="w-24 h-24 lg:w-32 lg:h-32 border-4 border-slate-900 ring-4 ring-primary shadow-2xl">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback className="text-4xl">{user.name[0] || 'U'}</AvatarFallback>
               </Avatar>
               <div className="absolute bottom-1 right-1 w-6 h-6 bg-emerald-500 rounded-full border-2 border-slate-900 flex items-center justify-center">
                  <Check size={12} className="text-white" />
               </div>
            </div>
            <div className="pb-2 space-y-2 min-w-0">
               <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-2xl lg:text-3xl font-bold font-display text-white leading-none truncate">{user.name}</h1>
                  <Badge className="bg-primary/20 text-primary border-primary/30 uppercase tracking-widest text-[9px] px-2 py-0.5">{t('profile.eliteTier')}</Badge>
               </div>
               <div className="flex flex-wrap items-center gap-4 text-slate-350 text-xs font-sans">
                  <span className="flex items-center gap-1.5"><MapPin size={13} className="text-primary" /> {t('profile.london')}</span>
                  <span className="flex items-center gap-1.5"><Calendar size={13} className="text-primary" /> {t('profile.joined')}</span>
                  <span className="flex items-center gap-1.5"><Star size={13} className="text-yellow-500 fill-yellow-500" /> {user.reputation} {t('profile.reputation')}</span>
               </div>
            </div>
         </div>

         <div className="absolute top-6 right-6 z-20 flex gap-2 font-sans">
            <Button 
              className="bg-primary hover:bg-primary/95 text-primary-foreground font-bold gap-2 rounded-xl text-xs px-4 h-10 shadow-lg"
              onClick={() => {
                setEditName(user.name);
                setEditLevel(user.level.toString());
                setEditAvatar(user.avatar);
                setIsEditOpen(true);
              }}
            >
               <Edit2 size={14} /> {t('profile.editProfile')}
            </Button>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Stats and Info Sidebar */}
         <div className="space-y-8 font-sans">
            <Card className="glass-card bg-card border-border">
               <CardHeader>
                  <CardTitle className="text-lg uppercase tracking-tight text-primary">{t('profile.statsTitle')}</CardTitle>
               </CardHeader>
               <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                     <div className="p-4 rounded-2xl bg-slate-100/50 dark:bg-slate-800/40 border border-border flex flex-col items-center shadow-sm">
                        <Trophy size={20} className="text-yellow-500 mb-2" />
                        <p className="text-2xl font-extrabold font-display text-foreground">{user.stats.uniqueOwned}</p>
                        <p className="text-[9px] uppercase font-bold text-muted-foreground tracking-widest text-center">{t('profile.cardId')}</p>
                     </div>
                     <div className="p-4 rounded-2xl bg-slate-100/50 dark:bg-slate-800/40 border border-border flex flex-col items-center shadow-sm">
                        <Repeat size={20} className="text-emerald-500 mb-2" />
                        <p className="text-2xl font-extrabold font-display text-foreground">{user.stats.repeatsCount}</p>
                        <p className="text-[9px] uppercase font-bold text-muted-foreground tracking-widest text-center">{t('profile.repeats')}</p>
                     </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                       <span className="text-muted-foreground">{t('profile.albumProgress')}</span>
                       <span className="font-bold text-primary">{collectionPercent}%</span>
                    </div>
                    <div className="h-2 bg-slate-150 dark:bg-slate-800 rounded-full overflow-hidden">
                       <div className="h-full bg-primary" style={{ width: `${collectionPercent}%` }} />
                    </div>
                  </div>
               </CardContent>
            </Card>


         </div>

         {/* Collection Summary & Recent Activity */}
         <div className="lg:col-span-2 space-y-8">
            <div className="space-y-6">
               <div className="flex items-center justify-between border-b border-border pb-4 font-sans">
                  <h2 className="text-xl font-bold font-display text-foreground">{t('profile.legendarySelection')}</h2>
                  <Button variant="link" className="text-primary font-bold text-xs p-0 h-auto" asChild>
                    <Link to="/album">{t('profile.viewAll')} →</Link>
                  </Button>
               </div>
               
               <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {legendaryStickers.slice(0, 3).map(s => (
                     <div key={s.id} className="cursor-pointer" onClick={() => setSelectedSticker(s)}>
                       <StickerCard sticker={s} variant="compact" />
                     </div>
                  ))}
                  {legendaryStickers.length === 0 && (
                    <p className="col-span-full py-8 text-center text-xs text-muted-foreground font-sans">
                      Nenhuma figurinha lendária na coleção atual.
                    </p>
                  )}
               </div>
            </div>

            <div className="space-y-6 font-sans">
               <div className="flex items-center justify-between border-b border-border pb-4">
                  <h2 className="text-xl font-bold font-display text-foreground">{t('profile.trustReviews')}</h2>
                  <span className="text-xs font-bold text-yellow-500 flex items-center gap-1.5">
                    <Star size={14} fill="currentColor" /> {user.reputation} ({t('profile.reviewsCount').replace('{count}', (user.level + 24).toString())})
                  </span>
               </div>
               
               <div className="space-y-4">
                  {[1, 2].map(i => (
                     <div key={i} className="p-5 rounded-2xl bg-slate-100/30 dark:bg-slate-800/20 border border-border flex gap-4 shadow-sm">
                        <Avatar className="h-9 w-9 shrink-0 border border-border">
                           <AvatarImage src={`https://avatar.iran.liara.run/public/${i + 14}`} />
                           <AvatarFallback>C</AvatarFallback>
                        </Avatar>
                        <div className="space-y-1 text-xs">
                           <div className="flex items-center gap-3 text-foreground">
                              <p className="font-bold">Collector_{i*43}</p>
                              <div className="flex text-yellow-500">
                                 <Star size={11} fill="currentColor" />
                                 <Star size={11} fill="currentColor" />
                                 <Star size={11} fill="currentColor" />
                                 <Star size={11} fill="currentColor" />
                                 <Star size={11} fill="currentColor" />
                              </div>
                           </div>
                           <p className="text-muted-foreground font-medium">{t('profile.reviewSample')}</p>
                           <p className="text-[9px] text-slate-400 dark:text-slate-500 uppercase tracking-widest">{t('profile.reviewDate')}</p>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </div>

      {/* Edit Profile Dialog Modal */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="max-w-md bg-card border border-border p-6 rounded-3xl text-foreground shadow-2xl">
          <DialogHeader className="font-sans">
            <DialogTitle className="text-xl font-extrabold font-display uppercase text-foreground tracking-wide">
              {t('profile.editTitle')}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground text-xs mt-1">
              {t('profile.editDesc')}
            </DialogDescription>
          </DialogHeader>

          {isSuccess ? (
            <div className="py-8 flex flex-col items-center justify-center space-y-3 text-center font-sans">
              <CheckCircle2 className="text-emerald-500" size={48} />
              <h3 className="font-bold text-foreground text-lg">{t('profile.successUpdate')}</h3>
              <p className="text-muted-foreground text-xs">{t('profile.successUpdateSub')}</p>
            </div>
          ) : (
            <form onSubmit={handleEditSubmit} className="space-y-4 pt-3 font-sans">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider">{t('profile.username')}</label>
                <Input 
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="bg-slate-50/50 dark:bg-slate-900/50 border-border h-11 text-foreground rounded-xl"
                  placeholder={t('profile.usernamePlaceholder')}
                  name="collector-name"
                  autoComplete="name"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider">{t('profile.levelLabel')}</label>
                <Input 
                  type="number"
                  value={editLevel}
                  onChange={(e) => setEditLevel(e.target.value)}
                  className="bg-slate-50/50 dark:bg-slate-900/50 border-border h-11 text-foreground font-mono rounded-xl"
                  placeholder={t('profile.levelPlaceholder')}
                  name="collector-level"
                  inputMode="numeric"
                  autoComplete="off"
                  min="1"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider">{t('profile.avatarPic')}</label>
                <Input 
                  value={editAvatar}
                  onChange={(e) => setEditAvatar(e.target.value)}
                  className="bg-slate-50/50 dark:bg-slate-900/50 border-border h-11 text-foreground text-xs rounded-xl"
                  placeholder={t('profile.avatarPlaceholder')}
                  name="collector-avatar"
                  autoComplete="url"
                />
              </div>

              <div className="flex gap-2 justify-end pt-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  className="h-10 text-xs rounded-xl border-border bg-card hover:bg-slate-50 dark:hover:bg-slate-800 text-foreground shadow-sm"
                  onClick={() => setIsEditOpen(false)}
                >
                  {t('market.cancel')}
                </Button>
                <Button 
                  type="submit" 
                  className="h-10 text-xs bg-primary hover:bg-primary/95 text-primary-foreground font-bold rounded-xl px-5 shadow-sm"
                >
                  {t('profile.saveChanges')}
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </motion.div>
  );
};

const Check = ({ size, className }: { size?: number, className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2500/svg" 
    width={size || 24} 
    height={size || 24} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="3" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default Profile;
