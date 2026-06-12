import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Trophy, 
  TrendingUp, 
  Clock, 
  ArrowUpRight, 
  Zap,
  Repeat,
  ShoppingCart,
  Search,
  Star,
  ChevronLeft,
  ChevronRight,
  History as HistoryIcon
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { ActivityType } from '../types';
import { formatActivityTimestamp, getActivityMessage } from '../lib/activity';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription 
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const ACTIVITY_PAGE_SIZE = 5;

const ActivityIcon = ({ type, size = 14 }: { type: ActivityType; size?: number }) => {
  switch (type) {
    case 'Trade':
      return <Repeat size={size} />;
    case 'Purchase':
      return <ShoppingCart size={size} />;
    default:
      return <Trophy size={size} />;
  }
};

const StatCard = ({ title, value, subValue, icon: Icon, delay, onClick }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    onClick={onClick}
    className={onClick ? "cursor-pointer" : ""}
  >
    <Card className="glass-card group overflow-hidden hover:border-primary/50 dark:hover:border-primary/40 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] transition-all duration-300 bg-card border-border">
      <CardContent className="p-6 relative">
        <div className="absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 opacity-10 rounded-full bg-primary blur-2xl group-hover:opacity-20 transition-opacity" />
        <div className="flex justify-between items-start z-10 relative">
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">{title}</p>
            <h3 className="text-3xl font-black font-display italic text-foreground">{value}</h3>
            {subValue && (
              <p className="text-[10px] text-muted-foreground mt-2 font-bold flex items-center gap-1 group-hover:text-primary transition-colors">
                <TrendingUp size={10} className="text-secondary" /> {subValue}
              </p>
            )}
          </div>
          <div className="w-12 h-12 bg-primary/5 dark:bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center text-primary shadow-sm">
            <Icon size={24} />
          </div>
        </div>
      </CardContent>
    </Card>
  </motion.div>
);

const Dashboard = () => {
  const { user, stickers, trades, t, albums, activeAlbumId, setActiveAlbumId } = useApp();
  const navigate = useNavigate();
  const [isActivityOpen, setIsActivityOpen] = useState(false);
  const [activityPage, setActivityPage] = useState(0);

  const activeAlbum = albums.find(a => a.id === activeAlbumId) || albums[0];
  const collectionProgress = (user.stats.uniqueOwned / user.stats.totalPossible) * 100 || 0;
  const pendingTrades = trades.filter(t => t.status === 'Pending').length;

  const albumSections = activeAlbum?.sections ?? [];
  const totalActivityPages = Math.ceil(user.activities.length / ACTIVITY_PAGE_SIZE);
  const pagedActivities = user.activities.slice(
    activityPage * ACTIVITY_PAGE_SIZE,
    activityPage * ACTIVITY_PAGE_SIZE + ACTIVITY_PAGE_SIZE
  );

  const userAlbums = albums.filter(a => a.inCollection);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="p-6 lg:p-10 space-y-8 max-w-7xl mx-auto"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[10px] font-black uppercase text-primary tracking-widest mb-1.5 flex items-center gap-1.5">
            <Trophy size={12} className="text-amber-500" />
            <span>{t('common.activeAlbum')}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold font-display text-foreground leading-tight">{t('dash.title')}</h1>
          <p className="text-muted-foreground text-sm mt-1">{t('dash.subtitle')}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          {userAlbums.length > 1 && (
            <Select value={activeAlbumId} onValueChange={setActiveAlbumId}>
              <SelectTrigger className="w-full sm:w-48 h-12 border-border bg-card text-foreground rounded-xl font-bold text-sm">
                <SelectValue placeholder={t('common.activeAlbum')} />
              </SelectTrigger>
              <SelectContent className="bg-card border border-border text-foreground rounded-xl">
                {userAlbums.map(album => (
                  <SelectItem key={album.id} value={album.id}>
                    {album.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          <Button 
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-12 px-6 rounded-xl shadow-lg shadow-primary/20" 
            onClick={() => navigate('/marketplace')}
          >
            {t('market.title')} <ArrowUpRight size={18} className="ml-2" />
          </Button>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title={t('dash.uniqueOwned')} 
          value={`${user.stats.uniqueOwned}/${user.stats.totalPossible}`} 
          subValue={t('dash.uniqueOwnedSub')}
          icon={Trophy} 
          delay={0.1}
          onClick={() => navigate('/album')}
        />
        <StatCard 
          title={t('dash.repeats')} 
          value={user.stats.repeatsCount} 
          subValue={t('dash.repeatsSub')}
          icon={Repeat} 
          delay={0.2}
          onClick={() => navigate('/trades')}
        />
        <StatCard 
          title={t('dash.activeTrades')} 
          value={pendingTrades.toString()} 
          subValue={t('dash.activeTradesSub')}
          icon={Zap} 
          delay={0.3}
          onClick={() => navigate('/trades')}
        />
        <StatCard 
          title={t('dash.marketValue')} 
          value={`$${(user.stats.uniqueOwned * 15.5).toFixed(2)}`} 
          subValue={t('dash.marketValueSub')}
          icon={TrendingUp} 
          delay={0.4}
          onClick={() => navigate('/marketplace')}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions + Album Sections Coverage */}
        <Card className="lg:col-span-2 glass-card bg-card border-border">
          <CardHeader className="pb-4">
            <CardTitle className="text-foreground text-lg flex items-center gap-2">
              <Star size={18} className="text-amber-500" />
              {t('dash.quickActions')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Quick Action Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: t('nav.catalog'), icon: Search, path: '/catalog', color: 'bg-blue-500/10 hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800' },
                { label: t('nav.marketplace'), icon: ShoppingCart, path: '/marketplace', color: 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800' },
                { label: t('nav.trades'), icon: Repeat, path: '/trades', color: 'bg-violet-500/10 hover:bg-violet-500/20 text-violet-600 dark:text-violet-400 border-violet-200 dark:border-violet-800' },
                { label: t('nav.album'), icon: Trophy, path: '/album', color: 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800' },
              ].map(({ label, icon: Icon, path, color }) => (
                <button
                  key={path}
                  onClick={() => navigate(path)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${color}`}
                >
                  <Icon size={22} />
                  <span className="text-[11px] font-bold tracking-wide text-center leading-tight">{label}</span>
                </button>
              ))}
            </div>

            {/* Album section coverage list */}
            {albumSections.length > 0 ? (
              <div className="space-y-3 border-t border-border pt-4">
                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{t('dash.albumSections')}</p>
                {albumSections.map((section, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <span className="text-xs font-semibold text-foreground w-28 shrink-0 truncate">{section.name}</span>
                    <Progress value={section.stickerNumbers.length > 0 ? 40 : 0} className="flex-1 h-2 bg-slate-100 dark:bg-slate-800" />
                    <Badge variant="outline" className="text-[10px] shrink-0 border-border text-muted-foreground">0/{section.stickerNumbers.length}</Badge>
                  </div>
                ))}
              </div>
            ) : (
              <div className="border-t border-border pt-4 text-center text-xs text-muted-foreground py-4">
                {t('dash.noSections')}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Right Sidebar Stats */}
        <div className="space-y-6">
          <Card className="glass-card bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg text-foreground">{t('dash.progress')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between mb-2 text-sm">
                <span className="text-muted-foreground">{t('profile.albumProgress')}</span>
                <span className="font-bold text-foreground">{collectionProgress.toFixed(1)}%</span>
              </div>
              <Progress value={collectionProgress} className="h-3 bg-slate-100 dark:bg-slate-800" />
              
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="text-center p-3 rounded-xl bg-slate-100/50 dark:bg-slate-800/40 border border-border">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">{t('album.statsMissing')}</p>
                  <p className="text-lg font-bold text-foreground">{user.stats.missingCount}</p>
                </div>
                <div className="text-center p-3 rounded-xl bg-slate-100/50 dark:bg-slate-800/40 border border-border">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">{t('catalog.categoryPlayer')}</p>
                  <p className="text-lg font-bold text-foreground">
                    {stickers.filter(s => s.isOwned && s.category === 'Player').length}/{stickers.filter(s => s.category === 'Player').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card bg-card border-border">
            <CardHeader>
              <CardTitle className="text-lg text-foreground flex items-center gap-2">
                <Clock size={18} className="text-primary" /> {t('dash.recentActivity')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {user.activities.slice(0, 3).map((activity) => (
                <div key={activity.id} className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 border border-border flex items-center justify-center shrink-0 text-muted-foreground">
                    <ActivityIcon type={activity.type} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-foreground leading-tight">{getActivityMessage(activity, t)}</p>
                    <p className="text-[9px] text-muted-foreground mt-0.5">{formatActivityTimestamp(activity.timestamp)}</p>
                  </div>
                </div>
              ))}
              <Button 
                variant="ghost" 
                className="w-full text-xs text-muted-foreground hover:bg-slate-100 dark:hover:bg-slate-800 border border-border h-9 rounded-xl"
                onClick={() => navigate('/activity-history')}
              >
                <HistoryIcon size={14} className="mr-2" />
                {t('dash.viewAllActivity')}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Activity Logs Dialog Modal */}
      <Dialog open={isActivityOpen} onOpenChange={(open) => { setIsActivityOpen(open); if (!open) setActivityPage(0); }}>
        <DialogContent className="max-w-lg bg-card border border-border p-6 rounded-3xl text-foreground shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-black font-display uppercase italic text-foreground">
              {t('dash.activityLogs')}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground text-xs">
              {t('dash.activityLogsSub')}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 mt-4">
            {pagedActivities.map((activity) => (
              <div key={activity.id} className="flex gap-3 p-3 bg-slate-100/50 dark:bg-slate-800/40 border border-border rounded-xl">
                <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <ActivityIcon type={activity.type} />
                </div>
                <div className="text-xs">
                  <p className="font-semibold text-foreground">{getActivityMessage(activity, t)}</p>
                  <p className="text-[10px] text-muted-foreground mt-1">{formatActivityTimestamp(activity.timestamp)}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalActivityPages > 1 && (
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
              <Button
                variant="ghost"
                size="sm"
                className="h-9 gap-1 text-muted-foreground hover:text-foreground"
                disabled={activityPage === 0}
                onClick={() => setActivityPage(p => Math.max(0, p - 1))}
              >
                <ChevronLeft size={16} /> {t('dash.prevPage')}
              </Button>
              <span className="text-xs text-muted-foreground font-semibold">
                {activityPage + 1} / {totalActivityPages}
              </span>
              <Button
                variant="ghost"
                size="sm"
                className="h-9 gap-1 text-muted-foreground hover:text-foreground"
                disabled={activityPage >= totalActivityPages - 1}
                onClick={() => setActivityPage(p => Math.min(totalActivityPages - 1, p + 1))}
              >
                {t('dash.nextPage')} <ChevronRight size={16} />
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </motion.div>
  );
};

export default Dashboard;
