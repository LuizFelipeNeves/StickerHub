import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Sticker, UserProfile, Listing, TradeProposal, AlbumData, AlbumSection, Rarity, Category, Activity, Purchase, Conversation, Message } from '../types';
import { MOCK_STICKERS, CURRENT_USER, MOCK_LISTINGS, MOCK_TRADES, MOCK_UCL_STICKERS } from '../data/mockData';
import { translations, TranslationKey, Language } from '../locales/translations';

interface AppContextType {
  albums: AlbumData[];
  activeAlbumId: string;
  setActiveAlbumId: (id: string) => void;
  suggestedAlbums: AlbumData[];
  addAlbumToCollection: (id: string) => void;
  removeAlbumFromCollection: (id: string) => void;
  suggestAlbum: (album: Omit<AlbumData, 'id' | 'stickers' | 'createdAt' | 'inCollection'>, stickerList: { name: string, number: string, rarity: Rarity, category: Category, marketPrice: number }[]) => void;
  approveAlbum: (id: string) => void;
  rejectAlbum: (id: string) => void;
  createAlbumDirectly: (album: Omit<AlbumData, 'id' | 'stickers' | 'createdAt' | 'inCollection'>, stickerList: { name: string, number: string, rarity: Rarity, category: Category, marketPrice: number }[]) => void;
  
  // Existing values adapted
  stickers: Sticker[];
  user: UserProfile;
  listings: Listing[];
  trades: TradeProposal[];
  selectedSticker: Sticker | null;
  setSelectedSticker: (sticker: Sticker | null) => void;
  buyListing: (listingId: string) => void;
  createListing: (stickerId: string, price: number, condition: 'Mint' | 'Good' | 'Used') => void;
  acceptTrade: (tradeId: string) => void;
  rejectTrade: (tradeId: string) => void;
  createTradeProposal: (offeredIds: string[], requestedIds: string[], partnerName: string) => void;
  toggleOwnership: (stickerId: string) => void;
  wishlistIds: string[];
  toggleWishlist: (stickerId: string) => void;
  changeQuantity: (stickerId: string, amount: number) => void;
  updateUserProfile: (name: string, avatar: string, level: number) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  requestAlbumEdit: (albumId: string, reason: string) => void;
  archiveAlbum: (albumId: string) => void;
  unarchiveAlbum: (albumId: string) => void;
  recordPurchase: (listingId: string) => void;
  conversations: Conversation[];
  createConversation: (participants: string[], subject: string, relatedEntity?: { type: 'Trade' | 'Listing'; id: string }) => void;
  addMessage: (conversationId: string, message: Message) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Initial Mock Albums Setup
const INITIAL_WORLD_CUP_ALBUM: AlbumData = {
  id: 'album-world-cup-2026',
  name: 'Copa do Mundo 2026',
  description: 'Coleção oficial licenciada StickerHub para o maior evento do futebol mundial.',
  imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=400&h=300',
  totalPossible: 600,
  sections: [
    { name: 'Estrelas Internacionais', stickerNumbers: MOCK_STICKERS.filter(s => s.category === 'Player').map(s => s.number) },
    { name: 'Estádios & Sedes', stickerNumbers: MOCK_STICKERS.filter(s => s.category === 'Stadium').map(s => s.number) },
    { name: 'Escudos das Seleções', stickerNumbers: MOCK_STICKERS.filter(s => s.category === 'Logo').map(s => s.number) },
    { name: 'Especiais', stickerNumbers: MOCK_STICKERS.filter(s => s.category === 'Special').map(s => s.number) }
  ],
  stickers: MOCK_STICKERS,
  inCollection: true,
  createdAt: new Date().toISOString()
};

const INITIAL_CHAMPIONS_LEAGUE_ALBUM: AlbumData = {
  id: 'album-champions-league-2026',
  name: 'UEFA Champions League 25/26',
  description: 'Coleção oficial do torneio de clubes mais prestigiado do mundo.',
  imageUrl: 'https://images.unsplash.com/photo-1543351611-58f69d7c1781?auto=format&fit=crop&q=80&w=400&h=300',
  totalPossible: 400,
  sections: [
    { name: 'UCL Stars', stickerNumbers: MOCK_UCL_STICKERS.filter(s => s.category === 'Player').map(s => s.number) },
    { name: 'UCL Stadiums', stickerNumbers: MOCK_UCL_STICKERS.filter(s => s.category === 'Stadium').map(s => s.number) },
    { name: 'UCL Logos', stickerNumbers: MOCK_UCL_STICKERS.filter(s => s.category === 'Logo').map(s => s.number) }
  ],
  stickers: MOCK_UCL_STICKERS,
  inCollection: false,
  createdAt: new Date().toISOString()
};

export const AppProvider = ({ children }: { children: ReactNode }) => {
  // Theme state
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('stickerhub_theme') as 'light' | 'dark') || 'light';
  });

  // Albums state
  const [albums, setAlbums] = useState<AlbumData[]>(() => {
    const stored = localStorage.getItem('stickerhub_albums');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error(e);
      }
    }
    return [INITIAL_WORLD_CUP_ALBUM, INITIAL_CHAMPIONS_LEAGUE_ALBUM];
  });

  const [activeAlbumId, setActiveAlbumId] = useState<string>(() => {
    return localStorage.getItem('stickerhub_active_album_id') || 'album-world-cup-2026';
  });

  const [suggestedAlbums, setSuggestedAlbums] = useState<AlbumData[]>(() => {
    const stored = localStorage.getItem('stickerhub_suggested_albums');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error(e);
      }
    }
    return [];
  });

  // Derived state
  const activeAlbum = albums.find(a => a.id === activeAlbumId) || albums.find(a => a.inCollection) || albums[0];
  const stickers = activeAlbum?.stickers || [];

  const [listings, setListings] = useState<Listing[]>(() => {
    const stored = localStorage.getItem('stickerhub_listings');
    return stored ? JSON.parse(stored) : MOCK_LISTINGS;
  });

  const [trades, setTrades] = useState<TradeProposal[]>(() => {
    const stored = localStorage.getItem('stickerhub_trades');
    return stored ? JSON.parse(stored) : MOCK_TRADES;
  });

  const [user, setUser] = useState<UserProfile>(CURRENT_USER);
  const [selectedSticker, setSelectedSticker] = useState<Sticker | null>(null);
  
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    const currentId = activeAlbum?.id || 'album-world-cup-2026';
    const stored = localStorage.getItem(`stickerhub_wishlist_${currentId}`);
    return stored ? JSON.parse(stored) : (currentId === 'album-world-cup-2026' ? ['2', '5'] : []);
  });

  const [language, setLanguage] = useState<Language>(() => {
    return (localStorage.getItem('stickerhub_lang') as Language) || 'pt';
  });

  const [conversations, setConversations] = useState<Conversation[]>([]);

  // Persist settings
  useEffect(() => {
    localStorage.setItem('stickerhub_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('stickerhub_albums', JSON.stringify(albums));
  }, [albums]);

  useEffect(() => {
    localStorage.setItem('stickerhub_suggested_albums', JSON.stringify(suggestedAlbums));
  }, [suggestedAlbums]);

  useEffect(() => {
    localStorage.setItem('stickerhub_listings', JSON.stringify(listings));
  }, [listings]);

  useEffect(() => {
    localStorage.setItem('stickerhub_trades', JSON.stringify(trades));
  }, [trades]);

  useEffect(() => {
    localStorage.setItem('stickerhub_lang', language);
  }, [language]);

  // Load wishlist when active album changes
  useEffect(() => {
    if (activeAlbum) {
      const stored = localStorage.getItem(`stickerhub_wishlist_${activeAlbum.id}`);
      const nextWishlist = stored ? JSON.parse(stored) : (activeAlbum.id === 'album-world-cup-2026' ? ['2', '5'] : []);
      setWishlistIds(nextWishlist);
      recalculateUserStats(activeAlbum.stickers, nextWishlist, activeAlbum.totalPossible);
    }
  }, [activeAlbumId]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const changeActiveAlbumId = (id: string) => {
    setActiveAlbumId(id);
    localStorage.setItem('stickerhub_active_album_id', id);
  };

  const t = (key: TranslationKey, params?: Record<string, string | number>) => {
    let result = translations[language]?.[key] || translations['pt']?.[key] || String(key);
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        result = result.replace(`{${k}}`, String(v));
      });
    }
    return result;
  };

  // Helper to recalculate stats
  const recalculateUserStats = (allStickers: Sticker[], currentWishlistIds: string[], totalPossibleCount: number) => {
    const uniqueOwned = allStickers.filter(s => s.isOwned).length;
    const totalOwned = allStickers.reduce((sum, s) => sum + s.quantity, 0);
    const missingCount = Math.max(0, totalPossibleCount - uniqueOwned);
    const repeatsCount = allStickers.reduce((sum, s) => sum + Math.max(0, s.quantity - 1), 0);

    setUser(prev => ({
      ...prev,
      stats: {
        ...prev.stats,
        uniqueOwned,
        totalOwned,
        missingCount,
        repeatsCount,
        wishlistCount: currentWishlistIds.length,
        totalPossible: totalPossibleCount
      }
    }));
  };

  // Update listings and trades if album updates
  const updateAlbumStickers = (albumId: string, updatedStickers: Sticker[]) => {
    setAlbums(prev => {
      const next = prev.map(a => {
        if (a.id === albumId) {
          return { ...a, stickers: updatedStickers };
        }
        return a;
      });
      if (albumId === activeAlbumId) {
        recalculateUserStats(updatedStickers, wishlistIds, activeAlbum.totalPossible);
      }
      return next;
    });
  };

  const addAlbumToCollection = (id: string) => {
    setAlbums(prev => prev.map(a => a.id === id ? { ...a, inCollection: true } : a));
    changeActiveAlbumId(id);
  };

  const removeAlbumFromCollection = (id: string) => {
    setAlbums(prev => {
      const next = prev.map(a => a.id === id ? { ...a, inCollection: false } : a);
      // If we removed the active album, switch to another one in collection
      if (id === activeAlbumId) {
        const remaining = next.find(a => a.inCollection);
        if (remaining) {
          setActiveAlbumId(remaining.id);
          localStorage.setItem('stickerhub_active_album_id', remaining.id);
        }
      }
      return next;
    });
  };

  const suggestAlbum = (
    albumDetails: Omit<AlbumData, 'id' | 'stickers' | 'createdAt' | 'inCollection'>, 
    stickerList: { name: string, number: string, rarity: Rarity, category: Category, marketPrice: number }[]
  ) => {
    const newId = `album-suggested-${Date.now()}`;
    const generatedStickers: Sticker[] = stickerList.map((s, index) => ({
      id: `${newId}-st-${index}`,
      name: s.name,
      country: albumDetails.name,
      rarity: s.rarity,
      number: s.number,
      imageUrl: `https://picsum.photos/seed/${s.number}/200/280`,
      category: s.category,
      isOwned: false,
      quantity: 0,
      marketPrice: s.marketPrice
    }));

    const newAlbum: AlbumData = {
      ...albumDetails,
      id: newId,
      stickers: generatedStickers,
      totalPossible: generatedStickers.length,
      isSuggested: true,
      suggestedBy: user.name,
      inCollection: false,
      createdAt: new Date().toISOString()
    };

    setSuggestedAlbums(prev => [newAlbum, ...prev]);
  };

  const approveAlbum = (id: string) => {
    const albumToApprove = suggestedAlbums.find(a => a.id === id);
    if (!albumToApprove) return;

    // Move from suggested to dynamic albums
    setSuggestedAlbums(prev => prev.filter(a => a.id !== id));
    setAlbums(prev => {
      const newAlbum = {
        ...albumToApprove,
        isSuggested: false,
        inCollection: true // Auto-add to collection for demo
      };
      return [...prev, newAlbum];
    });
    changeActiveAlbumId(id);
  };

  const rejectAlbum = (id: string) => {
    setSuggestedAlbums(prev => prev.filter(a => a.id !== id));
  };

  const createAlbumDirectly = (
    albumDetails: Omit<AlbumData, 'id' | 'stickers' | 'createdAt' | 'inCollection'>, 
    stickerList: { name: string, number: string, rarity: Rarity, category: Category, marketPrice: number }[]
  ) => {
    const newId = `album-custom-${Date.now()}`;
    const generatedStickers: Sticker[] = stickerList.map((s, index) => ({
      id: `${newId}-st-${index}`,
      name: s.name,
      country: albumDetails.name,
      rarity: s.rarity,
      number: s.number,
      imageUrl: `https://picsum.photos/seed/${s.number}/200/280`,
      category: s.category,
      isOwned: false,
      quantity: 0,
      marketPrice: s.marketPrice
    }));

    const newAlbum: AlbumData = {
      ...albumDetails,
      id: newId,
      stickers: generatedStickers,
      totalPossible: generatedStickers.length,
      inCollection: true, // Admin creations are auto-added to collection
      createdAt: new Date().toISOString()
    };

    setAlbums(prev => [...prev, newAlbum]);
    changeActiveAlbumId(newId);
  };

  const buyListing = (listingId: string) => {
    const listing = listings.find(l => l.id === listingId);
    if (!listing) return;

    setListings(prev => prev.filter(l => l.id !== listingId));

    // Determine which album this sticker belongs to
    const targetAlbumId = listing.albumId || activeAlbumId;
    const album = albums.find(a => a.id === targetAlbumId);
    if (!album) return;

    const updatedStickers = album.stickers.map(s => {
      if (s.id === listing.sticker.id) {
        return {
          ...s,
          isOwned: true,
          quantity: s.quantity + 1
        };
      }
      return s;
    });

    updateAlbumStickers(targetAlbumId, updatedStickers);

    // Record purchase
    recordPurchase(listingId);

    // Add activity with new structure
    setUser(prev => ({
      ...prev,
      activities: [
        {
          id: `act-${Date.now()}`,
          type: 'Purchase',
          translationKey: 'activity.purchaseSuccess',
          params: { stickerName: listing.sticker.name, price: listing.price },
          relatedEntityId: targetAlbumId,
          timestamp: new Date().toISOString()
        },
        ...prev.activities
      ]
    }));
  };

  const createListing = (stickerId: string, price: number, condition: 'Mint' | 'Good' | 'Used') => {
    const sticker = stickers.find(s => s.id === stickerId);
    if (!sticker) return;

    const newListing: Listing = {
      id: `l-${Date.now()}`,
      albumId: activeAlbumId,
      sticker,
      seller: {
        name: user.name,
        avatar: user.avatar,
        reputation: user.reputation,
      },
      price,
      condition,
      createdAt: new Date().toISOString()
    };

    setListings(prev => [newListing, ...prev]);

    setUser(prev => ({
      ...prev,
      activities: [
        {
          id: `act-${Date.now()}`,
          type: 'Sale',
          translationKey: 'activity.saleCompleted',
          params: { stickerName: sticker.name, price: price },
          relatedEntityId: activeAlbumId,
          timestamp: new Date().toISOString()
        },
        ...prev.activities
      ]
    }));
  };

  const acceptTrade = (tradeId: string) => {
    const trade = trades.find(t => t.id === tradeId);
    if (!trade) return;

    setTrades(prev => prev.map(t => t.id === tradeId ? { ...t, status: 'Accepted' } : t));

    const targetAlbumId = trade.albumId || activeAlbumId;
    const album = albums.find(a => a.id === targetAlbumId);
    if (!album) return;

    const updatedStickers = album.stickers.map(s => {
      const isOffered = trade.offeredItems.some(item => item.id === s.id);
      const isRequested = trade.requestedItems.some(item => item.id === s.id);

      if (isOffered) {
        return { ...s, isOwned: true, quantity: s.quantity + 1 };
      }
      if (isRequested) {
        const nextQty = Math.max(0, s.quantity - 1);
        return { ...s, quantity: nextQty, isOwned: nextQty > 0 };
      }
      return s;
    });

    updateAlbumStickers(targetAlbumId, updatedStickers);

    setUser(prev => ({
      ...prev,
      activities: [
        {
          id: `act-${Date.now()}`,
          type: 'Trade',
          translationKey: 'activity.tradeAccepted',
          params: { partnerName: trade.partner.name, albumName: album.name },
          relatedEntityId: targetAlbumId,
          timestamp: new Date().toISOString()
        },
        ...prev.activities
      ]
    }));
  };

  const rejectTrade = (tradeId: string) => {
    setTrades(prev => prev.map(t => t.id === tradeId ? { ...t, status: 'Rejected' } : t));
  };

  const createTradeProposal = (offeredIds: string[], requestedIds: string[], partnerName: string) => {
    const offered = stickers.filter(s => offeredIds.includes(s.id));
    const requested = stickers.filter(s => requestedIds.includes(s.id));

    const newProposal: TradeProposal = {
      id: `t-${Date.now()}`,
      albumId: activeAlbumId,
      partner: {
        name: partnerName,
        avatar: `https://avatar.iran.liara.run/public/${Math.floor(Math.random() * 50) + 1}`,
        reputation: 4.5
      },
      offeredItems: offered,
      requestedItems: requested,
      status: 'Pending',
      timestamp: new Date().toISOString(),
      isIncoming: false
    };

    setTrades(prev => [newProposal, ...prev]);

    setUser(prev => ({
      ...prev,
      activities: [
        {
          id: `act-${Date.now()}`,
          type: 'Trade',
          translationKey: 'activity.tradeSuccess',
          params: { partnerName: partnerName },
          relatedEntityId: activeAlbumId,
          timestamp: new Date().toISOString()
        },
        ...prev.activities
      ]
    }));
  };

  const toggleOwnership = (stickerId: string) => {
    const updatedStickers = stickers.map(s => {
      if (s.id === stickerId) {
        const isNowOwned = !s.isOwned;
        return {
          ...s,
          isOwned: isNowOwned,
          quantity: isNowOwned ? 1 : 0
        };
      }
      return s;
    });
    updateAlbumStickers(activeAlbumId, updatedStickers);
  };

  const toggleWishlist = (stickerId: string) => {
    const isAlreadyOnWishlist = wishlistIds.includes(stickerId);
    const next = isAlreadyOnWishlist 
      ? wishlistIds.filter(id => id !== stickerId) 
      : [...wishlistIds, stickerId];
    
    setWishlistIds(next);
    localStorage.setItem(`stickerhub_wishlist_${activeAlbumId}`, JSON.stringify(next));
    recalculateUserStats(stickers, next, activeAlbum.totalPossible);
  };

  const changeQuantity = (stickerId: string, amount: number) => {
    const updatedStickers = stickers.map(s => {
      if (s.id === stickerId) {
        const nextQty = Math.max(0, s.quantity + amount);
        return {
          ...s,
          quantity: nextQty,
          isOwned: nextQty > 0
        };
      }
      return s;
    });
    updateAlbumStickers(activeAlbumId, updatedStickers);
  };

  const updateUserProfile = (name: string, avatar: string, level: number) => {
    setUser(prev => ({
      ...prev,
      name,
      avatar,
      level
    }));
  };

  const requestAlbumEdit = (albumId: string, reason: string) => {
    setAlbums(prev => prev.map(a => 
      a.id === albumId 
        ? { ...a, status: 'EditRequested', editRequestReason: reason }
        : a
    ));
  };

  const archiveAlbum = (albumId: string) => {
    setAlbums(prev => prev.map(a => 
      a.id === albumId 
        ? { ...a, status: 'Archived', archivedAt: new Date().toISOString() }
        : a
    ));
  };

  const unarchiveAlbum = (albumId: string) => {
    setAlbums(prev => prev.map(a => 
      a.id === albumId 
        ? { ...a, status: 'Approved', archivedAt: undefined }
        : a
    ));
  };

  const recordPurchase = (listingId: string) => {
    const listing = listings.find(l => l.id === listingId);
    if (!listing) return;

    const purchase: Purchase = {
      id: `p-${Date.now()}`,
      albumId: listing.albumId || activeAlbumId,
      sticker: listing.sticker,
      seller: listing.seller,
      price: listing.price,
      condition: listing.condition,
      purchasedAt: new Date().toISOString()
    };

    setUser(prev => ({
      ...prev,
      purchaseHistory: [purchase, ...prev.purchaseHistory]
    }));
  };

  const createConversation = (participants: string[], subject: string, relatedEntity?: { type: 'Trade' | 'Listing'; id: string }) => {
    const newConversation: Conversation = {
      id: `conv-${Date.now()}`,
      participants,
      subject,
      messages: [],
      relatedEntity,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setConversations(prev => [newConversation, ...prev]);
  };

  const addMessage = (conversationId: string, message: Message) => {
    setConversations(prev => prev.map(conv => {
      if (conv.id === conversationId) {
        const updatedMessages = [...(conv.messages || []), message];
        return {
          ...conv,
          messages: updatedMessages,
          lastMessage: message,
          updatedAt: new Date().toISOString()
        };
      }
      return conv;
    }));
  };

  return (
    <AppContext.Provider value={{
      albums,
      activeAlbumId,
      setActiveAlbumId: changeActiveAlbumId,
      suggestedAlbums,
      addAlbumToCollection,
      removeAlbumFromCollection,
      suggestAlbum,
      approveAlbum,
      rejectAlbum,
      createAlbumDirectly,
      
      stickers,
      user,
      listings,
      trades,
      selectedSticker,
      setSelectedSticker,
      buyListing,
      createListing,
      acceptTrade,
      rejectTrade,
      createTradeProposal,
      toggleOwnership,
      wishlistIds,
      toggleWishlist,
      changeQuantity,
      updateUserProfile,
      language,
      setLanguage,
      t,
      theme,
      toggleTheme,
      requestAlbumEdit,
      archiveAlbum,
      unarchiveAlbum,
      recordPurchase,
      conversations,
      createConversation,
      addMessage
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
