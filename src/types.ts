export type Rarity = 'Common' | 'Rare' | 'Legendary';
export type Category = 'Player' | 'Stadium' | 'Logo' | 'Special';
export type TradeStatus = 'Pending' | 'Accepted' | 'Rejected' | 'Cancelled';
export type AlbumStatus = 'Approved' | 'EditRequested' | 'Archived' | 'Suggested';
export type ActivityType = 'Trade' | 'Purchase' | 'Sale' | 'NewSticker' | 'Comment' | 'Message' | 'AlbumAdded';

export interface AlbumSection {
  name: string;
  stickerNumbers: string[];
}

export interface AlbumData {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  sections: AlbumSection[];
  stickers: Sticker[];
  totalPossible: number;
  isSuggested?: boolean;
  suggestedBy?: string;
  inCollection?: boolean;
  status?: AlbumStatus;
  editRequestReason?: string;
  archivedAt?: string;
  createdAt: string;
}

export interface Sticker {
  id: string;
  name: string;
  country: string;
  position?: string;
  rarity: Rarity;
  number: string;
  imageUrl: string;
  category: Category;
  isOwned: boolean;
  quantity: number;
  marketPrice: number;
}

export interface Listing {
  id: string;
  albumId?: string; // Links listing to specific album
  sticker: Sticker;
  seller: {
    name: string;
    avatar: string;
    reputation: number;
  };
  price: number;
  condition: 'Mint' | 'Good' | 'Used';
  createdAt: string;
}

export interface TradeProposal {
  id: string;
  albumId?: string; // Links proposal to specific album
  partner: {
    name: string;
    avatar: string;
    reputation: number;
  };
  offeredItems: Sticker[];
  requestedItems: Sticker[];
  status: TradeStatus;
  timestamp: string;
  isIncoming: boolean;
}


export interface UserProfile {
  name: string;
  avatar: string;
  level: number;
  reputation: number;
  stats: {
    totalOwned: number;
    uniqueOwned: number;
    missingCount: number;
    repeatsCount: number;
    wishlistCount: number;
    totalPossible: number;
  };
  activities: Activity[];
  purchaseHistory: Purchase[];
}

export interface Activity {
  id: string;
  type: ActivityType;
  translationKey: string;
  params: Record<string, string | number>;
  relatedEntityId?: string;
  timestamp: string;
}

export interface Purchase {
  id: string;
  albumId: string;
  sticker: Sticker;
  seller: {
    name: string;
    avatar: string;
    reputation: number;
  };
  price: number;
  condition: 'Mint' | 'Good' | 'Used';
  purchasedAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  sender: {
    name: string;
    avatar: string;
  };
  content: string;
  timestamp: string;
  isRead: boolean;
}

export interface Conversation {
  id: string;
  participants: string[];
  subject: string;
  messages?: Message[];
  lastMessage?: Message;
  relatedEntity?: {
    type: 'Trade' | 'Listing';
    id: string;
  };
  createdAt: string;
  updatedAt: string;
}
