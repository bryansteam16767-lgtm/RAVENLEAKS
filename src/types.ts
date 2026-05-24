export interface Tweet {
  id: string;
  authorName: string;
  authorHandle: string;
  authorAvatar: string;
  content: string;
  timestamp: string;
  reactions: {
    likes: number;
    reposts: number;
    comments: number;
  };
  tweetUrl: string;
  hasMedia?: boolean;
  mediaUrl?: string;
  category: 'skins' | 'map' | 'weapon' | 'event' | 'collab';
  isOfficialHtmlEmbed?: boolean;
  embedCode?: string;
}

export interface CosmeticItem {
  id: string;
  name: string;
  description: string;
  price?: number;
  rarity: 'legendary' | 'epic' | 'rare' | 'uncommon' | 'common' | 'icon' | 'marvel' | 'starwars';
  type: 'skin' | 'pickaxe' | 'glider' | 'emote' | 'bundle' | 'backpack';
  imageUrl: string;
  status: 'filtrado' | 'confirmado' | 'encriptado';
  estimatedDate: string;
  hypeCount: number;
  votes: {
    hype: number;
    meh: number;
  };
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  date: string;
  imageUrl: string;
  author: string;
  tags: string[];
}
