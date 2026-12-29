import { useState } from 'react';
import { TrendingUp, Flame, Heart, Search, Crown } from 'lucide-react';
import type { Product } from './types';

const products: Product[] = [
  {
    id: '1',
    name: 'Mini Projecteur Galaxy Pro',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800',
    category: 'Maison',
    trendPercent: 184,
    demandPercent: 92,
    competitionLevel: 'Faible',
    competitionScore: 28,
    reachNumber: 2400000,
    reachDisplay: '2.4M',
    opalScore: 94,
    priceBuy: 12,
    priceSell: 49.99,
    netMargin: 37.99,
    roasTarget: 2.1,
    weeklyTrendHistory: [20, 35, 48, 70, 92],
    recommendationWhy: 'Explosion sur TikTok cette semaine, peu de boutiques dessus.',
    keyHighlights: ['Marge x4', 'Vidéo virale facile', 'Livraison 7 jours'],
    adAngle: 'Transforme ta chambre en 10 secondes',
    targetAudience: '18-30 ans',
    monthlySearches: 135000,
    isFavorite: false,
    isAddedToMyProducts: false,
    isFreshDrop: true,
  },
  {
    id: '2',
    name: 'Brosse Nettoyante Électrique',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800',
    category: 'Beauté',
    trendPercent: 127,
    demandPercent: 85,
    competitionLevel: 'Modérée',
    competitionScore: 51,
    reachNumber: 1800000,
    reachDisplay: '1.8M',
    opalScore: 88,
    priceBuy: 6,
    priceSell: 29.99,
    netMargin: 23.99,
    roasTarget: 1.8,
    weeklyTrendHistory: [30, 42, 55, 68, 85],
    recommendationWhy: 'Problème visible, résultat avant/après parfait en vidéo.',
    keyHighlights: ['Marge x5', 'Avant / Après', 'Petit produit'],
    adAngle: 'Ta peau en 60 secondes',
    targetAudience: 'Femmes 20-40 ans',
    monthlySearches: 98000,
    isFavorite: false,
    isAddedToMyProducts: false,
    isFreshDrop: true,
  },
];

export default function App() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [search, setSearch] = useState('');

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const toggleFav = (id: string) =>
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );

  return (
    <div className="min-h-screen bg-[#08080a] text-white p-5 max-w-6xl mx-auto">
      <header className="flex items-center justify-between py-4">
        <div className="flex items-center gap-2">
          <Crown className="text-[#d4af37]" />
          <h1 className="text-3xl font-bold gold-gradient-text">OPAL7</h1>
        </div>
        <span className="text-xs border gold-border text-[#d4af37] px-3 py-1 rounded-full">
          DROP DE LA SEMAINE
        </span>
      </header>

      <h2 className="text-2xl md:text-4xl mt-6 leading-tight">
        Arrête de tester les produits au hasard.
        <span className="gold-gradient-text block">Prédis les gagnants.</span>
      </h2>

      <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-3 mt-6">
        <Search size={18} className="text-neutral-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Chercher un produit..."
          className="bg-transparent outline-none w-full"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-5 mt-6">
        {filtered.map((p) => (
          <div key={p.id} className="card-luxury rounded-2xl overflow-hidden">
            <img src={p.image} alt={p.name} className="h-52 w-full object-cover" />
            <div className="p-5">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs text-[#d4af37]">{p.category}</p>
                  <h3 className="text-lg font-bold mt-1">{p.name}</h3>
                </div>
                <button onClick={() => toggleFav(p.id)}>
                  <Heart
                    className={favorites.includes(p.id) ? 'fill-red-500 text-red-500' : 'text-neutral-400'}
                  />
                </button>
              </div>

              <div className="flex gap-4 mt-4 font-data text-sm">
                <span className="flex items-center gap-1 text-green-400">
                  <TrendingUp size={16} /> +{p.trendPercent}%
                </span>
                <span className="flex items-center gap-1 text-[#d4af37]">
                  <Flame size={16} /> Score {p.opalScore}/100
                </span>
                <span>{p.reachDisplay} vues</span>
              </div>

              <p className="text-sm text-neutral-400 mt-3">{p.recommendationWhy}</p>

              <div className="flex justify-between mt-4 bg-black/40 rounded-xl p-3 font-data text-sm">
                <span>Achat<br /><b>{p.priceBuy}€</b></span>
                <span>Vente<br /><b>{p.priceSell}€</b></span>
                <span className="text-[#d4af37]">Marge<br /><b>+{p.netMargin}€</b></span>
              </div>

              <button className="w-full mt-4 bg-[#d4af37] text-black font-bold py-3 rounded-xl">
                Voir l'analyse complète
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
