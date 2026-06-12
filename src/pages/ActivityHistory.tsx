import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { ActivityType } from '../types';
import { 
  History, 
  Repeat, 
  ShoppingBag, 
  TrendingUp,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Filter
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ACTIVITY_TYPES, formatActivityTimestamp, getActivityMessage, getActivityTypeLabel } from '../lib/activity';

const ACTIVITY_PAGE_SIZE = 10;

const ActivityTypeIcon = ({ type }: { type: ActivityType }) => {
  switch (type) {
    case 'Trade':
      return <Repeat size={16} className="text-emerald-500" />;
    case 'Purchase':
      return <ShoppingBag size={16} className="text-blue-500" />;
    case 'Sale':
      return <TrendingUp size={16} className="text-orange-500" />;
    case 'NewSticker':
      return <Sparkles size={16} className="text-amber-500" />;
    default:
      return <History size={16} className="text-slate-500" />;
  }
};

const ActivityTypeBadgeColor = ({ type }: { type: ActivityType }) => {
  switch (type) {
    case 'Trade':
      return 'bg-emerald-100/50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 border-emerald-200/50 dark:border-emerald-800/50';
    case 'Purchase':
      return 'bg-blue-100/50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300 border-blue-200/50 dark:border-blue-800/50';
    case 'Sale':
      return 'bg-orange-100/50 dark:bg-orange-950/30 text-orange-700 dark:text-orange-300 border-orange-200/50 dark:border-orange-800/50';
    case 'NewSticker':
      return 'bg-amber-100/50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 border-amber-200/50 dark:border-amber-800/50';
    default:
      return 'bg-slate-100/50 dark:bg-slate-950/30 text-slate-700 dark:text-slate-300 border-slate-200/50 dark:border-slate-800/50';
  }
};

const ActivityHistory = () => {
  const { user, t } = useApp();
  const [filterType, setFilterType] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(0);

  const filtered = filterType 
    ? user.activities.filter(a => a.type === filterType)
    : user.activities;

  const totalPages = Math.ceil(filtered.length / ACTIVITY_PAGE_SIZE);
  const pagedActivities = filtered.slice(
    currentPage * ACTIVITY_PAGE_SIZE,
    currentPage * ACTIVITY_PAGE_SIZE + ACTIVITY_PAGE_SIZE
  );

  const handleFilterChange = (type: string | null) => {
    setFilterType(type);
    setCurrentPage(0);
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
          <History size={12} />
          <span>{t('history.allActivities')}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold font-display text-foreground leading-tight">
          {t('history.allActivities')}
        </h1>
        <p className="text-muted-foreground text-sm mt-1">{t('history.allActivitiesSub')}</p>
      </div>

      {/* Filter Section */}
      <Card className="glass-card bg-card border-border">
        <CardHeader className="pb-4">
          <CardTitle className="text-sm flex items-center gap-2">
            <Filter size={16} className="text-primary" />
            {t('history.filterAll')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={filterType === null ? 'default' : 'outline'}
              className={cn(
                'text-xs h-8 font-bold rounded-full',
                filterType === null && 'bg-primary text-primary-foreground'
              )}
              onClick={() => handleFilterChange(null)}
            >
              {t('history.filterAll')} ({user.activities.length})
            </Button>
            {ACTIVITY_TYPES.map(type => {
              const count = user.activities.filter(a => a.type === type).length;
              if (count === 0) return null;
              return (
                <Button
                  key={type}
                  variant={filterType === type ? 'default' : 'outline'}
                  className={cn(
                    'text-xs h-8 font-bold rounded-full',
                    filterType === type && 'bg-primary text-primary-foreground'
                  )}
                  onClick={() => handleFilterChange(type)}
                >
                  {getActivityTypeLabel(type, t)} ({count})
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Activities List */}
      <div className="space-y-3">
        {pagedActivities.length > 0 ? (
          <>
            {pagedActivities.map((activity, idx) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Card className="glass-card bg-card border-border hover:border-primary/50 transition-all duration-300">
                  <CardContent className="p-4 flex items-start gap-4">
                    {/* Icon */}
                    <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0 mt-1">
                      <ActivityTypeIcon type={activity.type} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                        <div className="flex-1">
                          <p className="text-sm font-bold text-foreground">
                            {getActivityMessage(activity, t)}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {formatActivityTimestamp(activity.timestamp)}
                          </p>
                        </div>
                        <Badge 
                          className={cn(
                            'text-[10px] font-black uppercase px-2 py-0.5 border shrink-0',
                            ActivityTypeBadgeColor({ type: activity.type })
                          )}
                        >
                          {getActivityTypeLabel(activity.type, t)}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 px-3 text-xs font-bold"
                  onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
                  disabled={currentPage === 0}
                >
                  <ChevronLeft size={14} className="mr-1" />
                  {t('dash.prevPage')}
                </Button>
                
                <span className="text-xs font-semibold text-muted-foreground">
                  {currentPage + 1} / {totalPages}
                </span>

                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 px-3 text-xs font-bold"
                  onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
                  disabled={currentPage === totalPages - 1}
                >
                  {t('dash.nextPage')}
                  <ChevronRight size={14} className="ml-1" />
                </Button>
              </div>
            )}
          </>
        ) : (
          <Card className="glass-card bg-card border-border">
            <CardContent className="p-12 text-center">
              <History size={32} className="mx-auto text-muted-foreground/50 mb-4" />
              <p className="text-sm font-semibold text-muted-foreground">
                {t('history.noActivities')}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </motion.div>
  );
};

export default ActivityHistory;
