import type { Activity, ActivityType } from '../types';
import type { TranslationKey } from '../locales/translations';

type Translate = (key: TranslationKey, params?: Record<string, string | number>) => string;

export const ACTIVITY_TYPES: ActivityType[] = [
  'Trade',
  'Purchase',
  'Sale',
  'NewSticker',
  'AlbumAdded',
  'Comment',
  'Message',
];

const ACTIVITY_TYPE_LABEL_KEYS: Record<ActivityType, TranslationKey> = {
  Trade: 'activity.type.trade',
  Purchase: 'activity.type.purchase',
  Sale: 'activity.type.sale',
  NewSticker: 'activity.type.newSticker',
  AlbumAdded: 'activity.type.albumAdded',
  Comment: 'activity.type.comment',
  Message: 'activity.type.message',
};

export const getActivityTypeLabel = (type: ActivityType, t: Translate) => {
  return t(ACTIVITY_TYPE_LABEL_KEYS[type]);
};

export const getActivityMessage = (activity: Activity, t: Translate) => {
  return t(activity.translationKey as TranslationKey, activity.params);
};

export const formatActivityTimestamp = (timestamp: string) => {
  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) {
    return timestamp;
  }

  return date.toLocaleString();
};
