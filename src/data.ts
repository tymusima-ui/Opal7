import type { Product } from './types';

const make = (p: Partial<Product> & Pick<Product,'id'|'name'|'image'|'category'|'opalScore'|'priceBuy'|'priceSell'>): Product => ({
  trendPercent: 120, demandPercent: 85, competitionLevel: 'Faible',
  competitionScore: 30, reachNumber: 1500000, reachDisplay: '1.5M',
  netMargin: +(p.priceSell - p.priceBuy).toFixed(2), roasTarget: 2,
  weeklyTrendHistory: [20,40,60,80,95],
  recommendationWhy: 'Forte demande cette semaine, peu de concurrence.',
  keyHighlights: ['Marge élevée','Vidéo virale facile'],
  adAngle: 'Résultat en 10 secondes', targetAudience: '18-35 ans',
  monthlySearches: 90000, isFavorite: false, isAddedToMyProducts: false,
  isFreshDrop: true, ...p,
});

export const products: Product[] = [
  make({id:'1',name:'Mini Projecteur Galaxy Pro',category:'Maison',opalScore:94,priceBuy:12,priceSell:49.99,trendPercent:184,reachDisplay:'2.4M',image:'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800'}),
  make({id:'2',name:'Brosse Nettoyante Électrique',category:'Beauté',opalScore:88,priceBuy:6,priceSell:29.99,trendPercent:127,reachDisplay:'1.8M',image:'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800'}),
  make({id:'3',name:'Humidificateur Volcan LED',category:'Maison',opalScore:91,priceBuy:9,priceSell:39.99,trendPercent:162,reachDisplay:'2.1M',image:'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800'}),
  make({id:'4',name:'Correcteur de Posture Invisible',category:'Santé',opalScore:86,priceBuy:4,priceSell:24.99,trendPercent:98,reachDisplay:'1.2M',image:'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800'}),
  make({id:'5',name:'Lampe Sunset RGB',category:'Déco',opalScore:89,priceBuy:7,priceSell:34.99,trendPercent:143,reachDisplay:'1.9M',image:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800'}),
  make({id:'6',name:'Mini Aspirateur Voiture',category:'Auto',opalScore:84,priceBuy:11,priceSell:44.99,trendPercent:87,reachDisplay:'980K',image:'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800'}),
  make({id:'7',name:'Gourde Motivation 2L',category:'Sport',opalScore:82,priceBuy:5,priceSell:27.99,trendPercent:76,reachDisplay:'860K',image:'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800'}),
  make({id:'8',name:'Support Téléphone Magnétique',category:'Tech',opalScore:90,priceBuy:3,priceSell:19.99,trendPercent:171,reachDisplay:'2.3M',image:'https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=800'}),
  make({id:'9',name:'Masque LED Visage',category:'Beauté',opalScore:93,priceBuy:18,priceSell:69.99,trendPercent:195,reachDisplay:'2.7M',image:'https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=800'}),
  make({id:'10',name:'Organisateur Câbles Bureau',category:'Tech',opalScore:80,priceBuy:2,priceSell:16.99,trendPercent:64,reachDisplay:'720K',image:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'}),
];
