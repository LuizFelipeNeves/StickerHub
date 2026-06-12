import { Sticker, UserProfile, Listing, TradeProposal } from '../types';

export const MOCK_STICKERS: Sticker[] = [
  {
    id: '1',
    name: 'Lionel Messi',
    country: 'Argentina',
    position: 'Forward',
    rarity: 'Legendary',
    number: 'ARG 10',
    imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=200&h=280',
    category: 'Player',
    isOwned: true,
    quantity: 1,
    marketPrice: 250.0,
  },
  {
    id: '2',
    name: 'Cristiano Ronaldo',
    country: 'Portugal',
    position: 'Forward',
    rarity: 'Legendary',
    number: 'POR 7',
    imageUrl: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&q=80&w=200&h=280',
    category: 'Player',
    isOwned: false,
    quantity: 0,
    marketPrice: 220.0,
  },
  {
    id: '3',
    name: 'Kylian Mbappé',
    country: 'France',
    position: 'Forward',
    rarity: 'Rare',
    number: 'FRA 10',
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=200&h=280',
    category: 'Player',
    isOwned: true,
    quantity: 2,
    marketPrice: 85.0,
  },
  {
    id: '4',
    name: 'Lusail Stadium',
    country: 'Qatar',
    rarity: 'Rare',
    number: 'STAD 01',
    imageUrl: 'https://images.unsplash.com/photo-1543351611-58f69d7c1781?auto=format&fit=crop&q=80&w=200&h=280',
    category: 'Stadium',
    isOwned: true,
    quantity: 1,
    marketPrice: 45.0,
  },
  {
    id: '5',
    name: 'Neymar Jr',
    country: 'Brazil',
    position: 'Forward',
    rarity: 'Legendary',
    number: 'BRA 10',
    imageUrl: 'https://images.unsplash.com/photo-1552667466-07770ae110d0?auto=format&fit=crop&q=80&w=200&h=280',
    category: 'Player',
    isOwned: false,
    quantity: 0,
    marketPrice: 180.0,
  },
  {
    id: '6',
    name: 'Official Trophy',
    country: 'FIFA',
    rarity: 'Legendary',
    number: 'LOGO 01',
    imageUrl: 'https://images.unsplash.com/photo-1614632537190-23e414dcb339?auto=format&fit=crop&q=80&w=200&h=280',
    category: 'Logo',
    isOwned: true,
    quantity: 1,
    marketPrice: 500.0,
  },
];

// Add more mock stickers to fill grids
for (let i = 7; i <= 30; i++) {
  MOCK_STICKERS.push({
    id: i.toString(),
    name: `Player ${i}`,
    country: i % 2 === 0 ? 'Brazil' : 'France',
    position: 'Midfielder',
    rarity: i % 5 === 0 ? 'Rare' : 'Common',
    number: `GEN ${i}`,
    imageUrl: `https://picsum.photos/seed/${i}/200/280`,
    category: 'Player',
    isOwned: i % 3 === 0,
    quantity: i % 3 === 0 ? 1 : 0,
    marketPrice: i % 5 === 0 ? 15.0 : 2.5,
  });
}

export const CURRENT_USER: UserProfile = {
  name: 'Alex Hunter',
  avatar: 'https://avatar.iran.liara.run/public/33',
  level: 42,
  reputation: 4.8,
  stats: {
    totalOwned: 154,
    uniqueOwned: 120,
    missingCount: 480,
    repeatsCount: 34,
    wishlistCount: 12,
    totalPossible: 600,
  },
  activities: [
    {
      id: 'a1',
      type: 'Trade',
      translationKey: 'activity.tradeSuccess',
      params: { partnerName: 'PogbaCollects' },
      timestamp: '2 hours ago',
    },
    {
      id: 'a2',
      type: 'Purchase',
      translationKey: 'activity.purchaseSuccess',
      params: { stickerName: 'Official Trophy', price: 500 },
      timestamp: '5 hours ago',
    },
    {
      id: 'a3',
      type: 'NewSticker',
      translationKey: 'activity.foundSticker',
      params: { stickerName: 'Lionel Messi', packType: 'Gold' },
      timestamp: '1 day ago',
    },
  ],
  purchaseHistory: [
    {
      id: 'p1',
      albumId: 'album-world-cup-2026',
      sticker: MOCK_STICKERS[5], // Official Trophy
      seller: {
        name: 'StickerKing',
        avatar: 'https://avatar.iran.liara.run/public/1',
        reputation: 4.9,
      },
      price: 500.0,
      condition: 'Mint',
      purchasedAt: '5 hours ago',
    },
  ],
};

export const MOCK_LISTINGS: Listing[] = [
  {
    id: 'l1',
    sticker: MOCK_STICKERS[1], // CR7
    seller: {
      name: 'StickerKing',
      avatar: 'https://avatar.iran.liara.run/public/1',
      reputation: 4.9,
    },
    price: 215.0,
    condition: 'Mint',
    createdAt: '1 hour ago',
  },
  {
    id: 'l2',
    sticker: MOCK_STICKERS[4], // Neymar
    seller: {
      name: 'Brasil_Cards',
      avatar: 'https://avatar.iran.liara.run/public/2',
      reputation: 4.7,
    },
    price: 175.0,
    condition: 'Good',
    createdAt: '3 hours ago',
  },
];

export const MOCK_TRADES: TradeProposal[] = [
  {
    id: 't1',
    partner: {
      name: 'GoalGetter99',
      avatar: 'https://avatar.iran.liara.run/public/3',
      reputation: 4.5,
    },
    offeredItems: [MOCK_STICKERS[2]], // Mbappé
    requestedItems: [MOCK_STICKERS[4]], // Stadium
    status: 'Pending',
    timestamp: '30 mins ago',
    isIncoming: true,
  },
];

export const MOCK_UCL_STICKERS: Sticker[] = [
  {
    id: 'ucl-1',
    name: 'Erling Haaland',
    country: 'Norway',
    position: 'Forward',
    rarity: 'Legendary',
    number: 'MCI 9',
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=200&h=280',
    category: 'Player',
    isOwned: false,
    quantity: 0,
    marketPrice: 195.0,
  },
  {
    id: 'ucl-2',
    name: 'Vinicius Jr',
    country: 'Brazil',
    position: 'Forward',
    rarity: 'Legendary',
    number: 'RMA 7',
    imageUrl: 'https://images.unsplash.com/photo-1552667466-07770ae110d0?auto=format&fit=crop&q=80&w=200&h=280',
    category: 'Player',
    isOwned: true,
    quantity: 1,
    marketPrice: 185.0,
  },
  {
    id: 'ucl-3',
    name: 'Jude Bellingham',
    country: 'England',
    position: 'Midfielder',
    rarity: 'Rare',
    number: 'RMA 5',
    imageUrl: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&q=80&w=200&h=280',
    category: 'Player',
    isOwned: true,
    quantity: 1,
    marketPrice: 120.0,
  },
  {
    id: 'ucl-4',
    name: 'Allianz Arena',
    country: 'Germany',
    rarity: 'Rare',
    number: 'STAD UCL',
    imageUrl: 'https://images.unsplash.com/photo-1543351611-58f69d7c1781?auto=format&fit=crop&q=80&w=200&h=280',
    category: 'Stadium',
    isOwned: false,
    quantity: 0,
    marketPrice: 40.0,
  },
  {
    id: 'ucl-5',
    name: 'UCL Trophy',
    country: 'UEFA',
    rarity: 'Legendary',
    number: 'LOGO UCL',
    imageUrl: 'https://images.unsplash.com/photo-1614632537190-23e414dcb339?auto=format&fit=crop&q=80&w=200&h=280',
    category: 'Logo',
    isOwned: false,
    quantity: 0,
    marketPrice: 350.0,
  }
];

// Add generic UCL stickers
for (let i = 6; i <= 20; i++) {
  MOCK_UCL_STICKERS.push({
    id: `ucl-${i}`,
    name: `UCL Star ${i}`,
    country: i % 2 === 0 ? 'Spain' : 'England',
    position: 'Midfielder',
    rarity: i % 4 === 0 ? 'Rare' : 'Common',
    number: `UCL ${i}`,
    imageUrl: `https://picsum.photos/seed/ucl-${i}/200/280`,
    category: 'Player',
    isOwned: false,
    quantity: 0,
    marketPrice: i % 4 === 0 ? 12.0 : 1.5,
  });
}

