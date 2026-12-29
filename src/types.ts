export type CompetitionLevel = 'Faible' | 'Modérée' | 'Élevée';

export interface SupplierInfo {
  name: string;
  platform: 'AliExpress' | 'Alibaba' | 'CJ Dropshipping' | 'Zendrop' | 'AutoDS';
  rating: number;
  deliveryDays: string;
  costEstimate: number;
  url: string;
  badge?: string;
  inStock: boolean;
}

export interface AdScript {
  id: string;
  title: string;
  type: 'Problem-Solution' | 'TikTok Made Me Buy It' | 'Price Comparison';
  hook: string;
  body: string;
  visualDirection: string;
  callToAction: string;
}

export interface Product {
  id: string;
  name: string;
  image: string;
  category: string;
  trendPercent: number;
  demandPercent: number;
  competitionLevel: CompetitionLevel;
  competitionScore: number;
  reachNumber: number;
  reachDisplay: string;
  opalScore: number;
  priceBuy: number;
  priceSell: number;
  netMargin: number;
  roasTarget: number;
  weeklyTrendHistory: number[];
  recommendationWhy: string;
  keyHighlights: string[];
  adAngle: string;
  targetAudience: string;
  monthlySearches: number;
  isFavorite: boolean;
  isAddedToMyProducts: boolean;
  status?: 'À tester' | 'En boutique' | 'Campagne active' | 'Archivé';
  dateAdded?: string;
  suppliers?: SupplierInfo[];
  adScripts?: AdScript[];
  weekBatch?: 'current' | 'previous';
  isFreshDrop?: boolean;
  dropDate?: string;
  dropWeekLabel?: string;
  dropWeekId?: string;
  fallbackImage?: string;
  scannedHashtags?: string[];
}

export interface UserProfile {
  name: string;
  email: string;
  country: string;
  storeType: string;
  isLoggedIn: boolean;
  planName: string;
  planPrice: string;
  planExpirationDate: string;
  billingCycle: 'mensuel' | 'annuel';
}

export interface SocialScanItem {
  id: string;
  productName: string;
  category: string;
  hashtag: string;
  author: string;
  videoUrl: string;
  playCount: number;
  diggCount: number;
  shareCount: number;
  commentCount: number;
  caption: string;
  thumbnail: string;
  fallbackImage?: string;
  demandPercent: number;
  trendPercent: number;
  competitionLevel: CompetitionLevel;
  reachDisplay: string;
  opalScore: number;
  priceBuy: number;
  priceSell: number;
  netMargin: number;
  hookAngle: string;
  recommendation: string;
  sourcePlatform?: 'tiktok' | 'instagram' | 'aliexpress' | 'alibaba';
  moqLabel?: string;
  ordersCount?: number;
  rating?: number;
  supplierVerified?: boolean;
}

export type TabKey = 
  | 'home' 
  | 'tendances' 
  | 'scanner' 
  | 'produits' 
  | 'favoris' 
  | 'analyse' 
  | 'profil' 
  | 'abonnement';
