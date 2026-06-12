import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Library, 
  ShoppingCart, 
  Repeat, 
  User, 
  Menu,
  Trophy,
  Bell,
  ChevronRight,
  Sun,
  Moon,
  PlusCircle,
  Shield,
  Compass,
  MessageSquare,
  History,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useApp } from './context/AppContext';
import { StickerDetailModal } from './components/cards/StickerDetailModal';
import { formatActivityTimestamp, getActivityMessage } from './lib/activity';

import Dashboard from './pages/Dashboard';
import Catalog from './pages/Catalog';
import Album from './pages/Album';
import Marketplace from './pages/Marketplace';
import TradeHub from './pages/TradeHub';
import Profile from './pages/Profile';
import ExploreAlbums from './pages/ExploreAlbums';
import SuggestAlbum from './pages/SuggestAlbum';
import AdminPanel from './pages/AdminPanel';
import Chat from './pages/Chat';
import ActivityHistory from './pages/ActivityHistory';

const SidebarItem = ({ icon: Icon, label, path, active, onClick }: { icon: any, label: string, path: string, active: boolean, onClick?: () => void }) => (
  <Link to={path} onClick={onClick}>
    <motion.div
      whileHover={{ x: 4 }}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
        active 
          ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' 
          : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
      {active && (
        <motion.div 
          layoutId="active-pill" 
          className="ml-auto"
        >
          <ChevronRight size={16} />
        </motion.div>
      )}
    </motion.div>
  </Link>
);

export function AppContent() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isNotificationsOpen, setNotificationsOpen] = useState(false);
  const { user, language, setLanguage, t, theme, toggleTheme, albums, activeAlbumId, setActiveAlbumId, trades, wishlistIds } = useApp();
  const location = useLocation();

  const collectionAlbums = albums.filter(a => a.inCollection);
  const activeAlbum = albums.find(a => a.id === activeAlbumId) || collectionAlbums[0] || albums[0];
  const pendingTrades = trades.filter(trade => trade.status === 'Pending').length;
  const notifications = [
    ...user.activities.slice(0, 4).map(activity => ({
      id: activity.id,
      title: getActivityMessage(activity, t),
      meta: formatActivityTimestamp(activity.timestamp),
      icon: History,
      path: '/activity-history',
    })),
    ...(pendingTrades > 0 ? [{
      id: 'pending-trades',
      title: t('notifications.pendingTrades', { count: pendingTrades }),
      meta: t('notifications.actionRequired'),
      icon: AlertCircle,
      path: '/trades',
    }] : []),
    ...(wishlistIds.length > 0 ? [{
      id: 'wishlist',
      title: t('notifications.wishlistItems', { count: wishlistIds.length }),
      meta: t('notifications.marketWatch'),
      icon: CheckCircle2,
      path: '/marketplace',
    }] : []),
  ].slice(0, 6);

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground transition-colors duration-300">
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-black/40 md:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-slate-50/95 dark:bg-slate-900/95 backdrop-blur-md border-r border-slate-200 dark:border-slate-800 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full p-6">
          <div className="flex items-center gap-3 mb-8 px-2 group cursor-pointer font-sans">
            <div className="w-10 h-10 bg-gradient-to-tr from-primary to-blue-400 rounded-xl flex items-center justify-center text-primary-foreground font-black italic text-xl shadow-[0_4px_12px_rgba(37,99,235,0.2)]">
              S
            </div>
            <h1 className="text-xl font-black font-display tracking-tighter uppercase italic text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400">
              StickerHub
            </h1>
          </div>

          <div className="mb-6 px-2 py-2 rounded-xl bg-slate-200/50 dark:bg-slate-800/50 border border-slate-300/40 dark:border-slate-700/40 text-xs font-sans">
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-black mb-1">{t('common.activeAlbum')}</p>
            <p className="font-extrabold truncate text-foreground flex items-center gap-1.5">
              <Trophy size={12} className="text-amber-500" />
              {activeAlbum?.name || t('common.loading')}
            </p>
          </div>

          <nav className="flex-1 space-y-1 font-sans overflow-y-auto scroll-area pr-1">
            <SidebarRoutes onLinkClick={() => setSidebarOpen(false)} />
          </nav>

          <div className="mt-auto p-4 rounded-2xl bg-gradient-to-br from-primary/5 to-blue-200/25 dark:from-primary/10 dark:to-blue-900/10 border border-slate-200 dark:border-slate-800 font-sans">
            <div className="flex items-center gap-3 mb-3">
              <Avatar className="w-10 h-10 border-2 border-primary/40 p-0.5">
                <AvatarImage src={user.avatar} className="rounded-full" />
                <AvatarFallback>{user.name[0]}</AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="text-sm font-black uppercase italic tracking-tight text-foreground truncate">{user.name}</p>
                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{t('nav.level')} {user.level}</p>
              </div>
            </div>
            <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-xs text-left px-2 rounded-lg" asChild>
              <Link to="/profile">
                <span className="flex items-center"><User size={16} className="mr-2 text-primary" /> {t('nav.viewProfile')}</span>
              </Link>
            </Button>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 relative h-full">
        <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl flex items-center justify-between px-6 sticky top-0 z-30 font-sans transition-colors duration-300">
          <div className="flex items-center gap-4 min-w-0 flex-1 mr-4">
            <Button variant="ghost" size="icon" aria-label={t('common.openMenu')} className="md:hidden text-foreground hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => setSidebarOpen(true)}>
              <Menu size={24} />
            </Button>

            <div className="flex items-center gap-2 max-w-[200px] sm:max-w-[300px]">
              <Trophy size={16} className="text-amber-500 shrink-0 hidden sm:block" />
              <select 
                aria-label={t('common.activeAlbum')}
                value={activeAlbumId} 
                onChange={(e) => setActiveAlbumId(e.target.value)}
                className="bg-slate-100 dark:bg-slate-800 border border-slate-250 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs font-black uppercase italic tracking-wide text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer w-full [color-scheme:light] dark:[color-scheme:dark]"
              >
                {collectionAlbums.map(album => (
                  <option key={album.id} value={album.id}>
                    {album.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <Button 
              variant="ghost" 
              size="icon" 
              aria-label={theme === 'dark' ? t('common.switchLight') : t('common.switchDark')}
              className="text-muted-foreground hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full" 
              onClick={toggleTheme}
            >
              {theme === 'dark' ? <Sun size={20} className="text-yellow-500" /> : <Moon size={20} className="text-slate-600" />}
            </Button>

            <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-1 rounded-xl text-[10px] font-bold font-mono">
              <button 
                aria-label={t('common.portuguese')}
                onClick={() => setLanguage('pt')} 
                className={`px-3 py-1.5 rounded-lg transition-all ${language === 'pt' ? 'bg-primary text-primary-foreground font-black' : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'}`}
              >
                PT
              </button>
              <button 
                aria-label={t('common.english')}
                onClick={() => setLanguage('en')} 
                className={`px-3 py-1.5 rounded-lg transition-all ${language === 'en' ? 'bg-primary text-primary-foreground font-black' : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'}`}
              >
                EN
              </button>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100/55 dark:border-emerald-900/50 rounded-full">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-black tracking-widest text-emerald-600 dark:text-emerald-400 uppercase">{t('nav.liveMarket')}</span>
            </div>
            
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                aria-label={t('notifications.title')}
                aria-expanded={isNotificationsOpen}
                className="text-muted-foreground relative hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full"
                onClick={() => setNotificationsOpen(open => !open)}
              >
                <Bell size={20} className="text-slate-600 dark:text-slate-300" />
                {notifications.length > 0 && (
                  <span className="absolute top-2 right-2 min-w-2.5 h-2.5 bg-primary rounded-full border border-white dark:border-slate-950" />
                )}
              </Button>

              <AnimatePresence>
                {isNotificationsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    className="absolute right-0 mt-3 w-[min(22rem,calc(100vw-2rem))] rounded-2xl border border-border bg-card text-card-foreground shadow-2xl overflow-hidden"
                  >
                    <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                      <div>
                        <p className="text-sm font-black text-foreground">{t('notifications.title')}</p>
                        <p className="text-[10px] text-muted-foreground">{t('notifications.subtitle')}</p>
                      </div>
                      <span className="text-[10px] font-black text-primary bg-primary/10 rounded-full px-2 py-1">{notifications.length}</span>
                    </div>

                    <div className="max-h-80 overflow-y-auto scroll-area">
                      {notifications.length > 0 ? notifications.map(notification => {
                        const Icon = notification.icon;
                        return (
                          <Link
                            key={notification.id}
                            to={notification.path}
                            onClick={() => setNotificationsOpen(false)}
                            className="flex gap-3 px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-800 border-b border-border last:border-b-0 transition-colors"
                          >
                            <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                              <Icon size={16} />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-foreground leading-snug line-clamp-2">{notification.title}</p>
                              <p className="text-[10px] text-muted-foreground mt-1">{notification.meta}</p>
                            </div>
                          </Link>
                        );
                      }) : (
                        <div className="px-4 py-8 text-center">
                          <Bell size={24} className="mx-auto text-muted-foreground/60 mb-2" />
                          <p className="text-xs font-semibold text-muted-foreground">{t('notifications.empty')}</p>
                        </div>
                      )}
                    </div>

                    <Link
                      to="/activity-history"
                      onClick={() => setNotificationsOpen(false)}
                      className="block px-4 py-3 text-center text-xs font-black text-primary hover:bg-primary/5 border-t border-border"
                    >
                      {t('notifications.viewActivity')}
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto scroll-area">
          <AnimatePresence mode="wait">
            <Routes location={location}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/album" element={<Album />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/trades" element={<TradeHub />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/explore-albums" element={<ExploreAlbums />} />
              <Route path="/suggest-album" element={<SuggestAlbum />} />
              <Route path="/admin-panel" element={<AdminPanel />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/activity-history" element={<ActivityHistory />} />
            </Routes>
          </AnimatePresence>
        </main>
      </div>

      <StickerDetailModal />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

function SidebarRoutes({ onLinkClick }: { onLinkClick?: () => void }) {
  const location = useLocation();
  const { t } = useApp();
  return (
    <>
      <SidebarItem icon={LayoutDashboard} label={t('nav.dashboard')} path="/" active={location.pathname === '/'} onClick={onLinkClick} />
      <SidebarItem icon={Library} label={t('nav.catalog')} path="/catalog" active={location.pathname === '/catalog'} onClick={onLinkClick} />
      <SidebarItem icon={Trophy} label={t('nav.album')} path="/album" active={location.pathname === '/album'} onClick={onLinkClick} />
      <SidebarItem icon={Compass} label={t('nav.exploreAlbums')} path="/explore-albums" active={location.pathname === '/explore-albums'} onClick={onLinkClick} />
      <SidebarItem icon={ShoppingCart} label={t('nav.marketplace')} path="/marketplace" active={location.pathname === '/marketplace'} onClick={onLinkClick} />
      <SidebarItem icon={Repeat} label={t('nav.trades')} path="/trades" active={location.pathname === '/trades'} onClick={onLinkClick} />
      <SidebarItem icon={MessageSquare} label={t('nav.conversations')} path="/chat" active={location.pathname === '/chat'} onClick={onLinkClick} />
      <SidebarItem icon={PlusCircle} label={t('nav.suggestAlbum')} path="/suggest-album" active={location.pathname === '/suggest-album'} onClick={onLinkClick} />
      <SidebarItem icon={Shield} label={t('nav.adminPanel')} path="/admin-panel" active={location.pathname === '/admin-panel'} onClick={onLinkClick} />
    </>
  );
}
