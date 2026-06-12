import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Plus, Check, Trophy, BookOpen, PlusCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ExploreAlbums = () => {
  const { albums, addAlbumToCollection, t } = useApp();
  const [search, setSearch] = useState('');
  const [successId, setSuccessId] = useState<string | null>(null);
  const navigate = useNavigate();

  const filteredAlbums = albums.filter(a => 
    a.name.toLowerCase().includes(search.toLowerCase()) || 
    a.description.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = (id: string) => {
    addAlbumToCollection(id);
    setSuccessId(id);
    setTimeout(() => {
      setSuccessId(null);
    }, 2000);
  };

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
             <BookOpen className="text-primary" size={32} />
             {t('explore.title')}
          </h1>
          <p className="text-muted-foreground mt-1">{t('explore.subtitle')}</p>
        </div>
        
        <Button 
          className="h-12 px-6 gap-2 bg-primary hover:bg-primary/95 text-primary-foreground font-bold shadow-lg shadow-primary/20"
          onClick={() => navigate('/suggest-album')}
        >
          <PlusCircle size={18} /> {t('explore.suggestBtn')}
        </Button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
        <Input 
          placeholder={t('explore.searchPlaceholder')} 
          className="pl-10 bg-card border-border h-12 text-foreground focus:ring-1 focus:ring-primary transition-all rounded-xl"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Albums Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAlbums.map((album) => {
          const uniqueOwned = album.stickers.filter(s => s.isOwned).length;
          const progressPercent = (uniqueOwned / album.totalPossible) * 100;

          return (
            <motion.div
              layout
              key={album.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="group"
            >
              <Card className="glass-card overflow-hidden hover:border-primary/50 dark:hover:border-primary/40 hover:shadow-xl transition-all duration-300 flex flex-col h-full bg-card">
                {/* Album Cover */}
                <div className="relative h-48 w-full overflow-hidden border-b border-border bg-muted">
                  <img 
                    src={album.imageUrl || 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=400&h=300'} 
                    alt={album.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {album.inCollection && (
                    <div className="absolute top-3 right-3 z-10">
                      <Badge className="bg-emerald-500 text-white font-bold uppercase tracking-wider text-[9px] px-2 py-0.5 border-none">
                        {t('explore.inCollection')}
                      </Badge>
                    </div>
                  )}
                </div>

                <CardContent className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold font-display uppercase italic tracking-tight text-foreground group-hover:text-primary transition-colors">
                      {album.name}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                      {album.description}
                    </p>
                  </div>

                  <div className="space-y-4 pt-2">
                    {/* Stats */}
                    <div className="flex justify-between items-center text-xs font-bold text-muted-foreground">
                      <span>{album.totalPossible} Figurinhas</span>
                      {album.inCollection && (
                        <span className="text-primary font-black italic">{progressPercent.toFixed(0)}%</span>
                      )}
                    </div>

                    {/* Progress Bar (if in collection) */}
                    {album.inCollection && (
                      <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full transition-all duration-500" 
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                    )}

                    {/* Action Button */}
                    <div className="pt-2">
                      {album.inCollection ? (
                        <Button 
                          variant="outline" 
                          className="w-full h-11 border-border text-foreground hover:bg-slate-100 dark:hover:bg-slate-800 font-bold rounded-xl"
                          onClick={() => {
                            addAlbumToCollection(album.id);
                            navigate('/album');
                          }}
                        >
                          {t('common.viewAlbum')}
                        </Button>
                      ) : (
                        <Button 
                          className={`w-full h-11 font-bold rounded-xl transition-all ${
                            successId === album.id 
                              ? 'bg-emerald-500 hover:bg-emerald-600 text-white' 
                              : 'bg-primary hover:bg-primary/95 text-primary-foreground shadow-md shadow-primary/10'
                          }`}
                          onClick={() => handleAdd(album.id)}
                        >
                          {successId === album.id ? (
                            <span className="flex items-center gap-1.5"><Check size={16} /> {t('explore.added')}</span>
                          ) : (
                            <span className="flex items-center gap-1.5"><Plus size={16} /> {t('explore.addCollection')}</span>
                          )}
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}

        {filteredAlbums.length === 0 && (
          <div className="col-span-full py-20 text-center space-y-4">
             <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto text-slate-400 border border-slate-200/50 dark:border-slate-700/50">
                <Search size={32} />
             </div>
             <div className="space-y-1">
                <h3 className="text-xl font-bold font-display text-foreground">{t('explore.noAlbums')}</h3>
                <p className="text-muted-foreground text-xs">{t('explore.noAlbumsSub')}</p>
              </div>
             <Button variant="outline" className="text-foreground border-border hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl" onClick={() => navigate('/suggest-album')}>
               {t('explore.suggestBtn')}
             </Button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ExploreAlbums;
