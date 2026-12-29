import { useState } from 'react';
import { TrendingUp, Flame, Heart, Search, Crown, Home, BarChart3, User, ArrowLeft, X } from 'lucide-react';
import { products } from './data';
import type { Product } from './types';

export default function App() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<'home'|'tendances'|'favoris'|'profil'>('home');
  const [selected, setSelected] = useState<Product | null>(null);

  const toggleFav = (id: string) => setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);

  let list = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
  if (tab === 'favoris') list = list.filter(p => favorites.includes(p.id));
  if (tab === 'tendances') list = [...list].sort((a,b) => b.trendPercent - a.trendPercent);

  if (selected) return (
    <div className="min-h-screen bg-[#08080a] text-white max-w-3xl mx-auto pb-10">
      <img src={selected.image} className="h-72 w-full object-cover" />
      <button onClick={() => setSelected(null)} className="absolute top-4 left-4 bg-black/70 p-2 rounded-full"><ArrowLeft /></button>
      <div className="p-5">
        <p className="text-[#d4af37] text-sm">{selected.category} • Score OPAL {selected.opalScore}/100</p>
        <h1 className="text-3xl font-bold mt-2">{selected.name}</h1>
        <p className="text-neutral-400 mt-3">{selected.recommendationWhy}</p>
        <div className="grid grid-cols-3 gap-3 mt-6 text-center">
          <div className="bg-white/5 rounded-xl p-3">Tendance<br/><b className="text-green-400">+{selected.trendPercent}%</b></div>
          <div className="bg-white/5 rounded-xl p-3">Demande<br/><b>{selected.demandPercent}%</b></div>
          <div className="bg-white/5 rounded-xl p-3">Concurrence<br/><b>{selected.competitionLevel}</b></div>
          <div className="bg-white/5 rounded-xl p-3">Achat<br/><b>{selected.priceBuy}€</b></div>
          <div className="bg-white/5 rounded-xl p-3">Vente<br/><b>{selected.priceSell}€</b></div>
          <div className="bg-white/5 rounded-xl p-3">Marge<br/><b className="text-[#d4af37]">+{selected.netMargin}€</b></div>
        </div>
        <h3 className="font-bold mt-6">Angle pub gagnant</h3>
        <p className="text-neutral-300 mt-1">"{selected.adAngle}"</p>
        <h3 className="font-bold mt-5">Audience</h3>
        <p className="text-neutral-300 mt-1">{selected.targetAudience} • {selected.reachDisplay} vues • {selected.monthlySearches.toLocaleString()} recherches/mois</p>
        <button onClick={() => toggleFav(selected.id)} className="w-full mt-7 bg-[#d4af37] text-black font-bold py-3 rounded-xl">
          {favorites.includes(selected.id) ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#08080a] text-white p-5 max-w-6xl mx-auto pb-28">
      <header className="flex items-center justify-between py-4">
        <div className="flex items-center gap-2"><Crown className="text-[#d4af37]" /><h1 className="text-3xl font-bold gold-gradient-text">OPAL7</h1></div>
        <span className="text-xs border gold-border text-[#d4af37] px-3 py-1 rounded-full">DROP DE LA SEMAINE</span>
      </header>

      {tab === 'profil' ? (
        <div className="text-center mt-16">
          <div className="w-20 h-20 mx-auto rounded-full bg-[#d4af37] text-black flex items-center justify-center text-3xl font-bold">O7</div>
          <h2 className="text-2xl font-bold mt-4">Mon compte OPAL7</h2>
          <p className="text-neutral-400 mt-2">{favorites.length} produit(s) en favoris</p>
          <button className="mt-6 bg-[#d4af37] text-black font-bold px-6 py-3 rounded-xl">Passer en Premium</button>
        </div>
      ) : (<>
        <h2 className="text-2xl md:text-4xl mt-6 leading-tight">Arrête de tester les produits au hasard.<span className="gold-gradient-text block">Prédis les gagnants.</span></h2>
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-3 mt-6">
          <Search size={18} className="text-neutral-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Chercher un produit..." className="bg-transparent outline-none w-full" />
        </div>
        <p className="text-sm text-neutral-400 mt-4">{list.length} produit(s) {tab === 'favoris' ? 'en favoris' : tab === 'tendances' ? 'triés par tendance' : 'gagnants cette semaine'}</p>
        {list.length === 0 && <p className="text-center text-neutral-500 mt-16">Aucun produit ici pour le moment.<br/>Clique sur le cœur d'un produit pour l'ajouter.</p>}
        <div className="grid md:grid-cols-2 gap-5 mt-4">
          {list.map(p => (
            <div key={p.id} className="card-luxury rounded-2xl overflow-hidden">
              <img src={p.image} alt={p.name} className="h-52 w-full object-cover" onClick={() => setSelected(p)} />
              <div className="p-5">
                <div className="flex justify-between items-start">
                  <div><p className="text-xs text-[#d4af37]">{p.category}</p><h3 className="text-lg font-bold mt-1">{p.name}</h3></div>
                  <button onClick={() => toggleFav(p.id)}><Heart className={favorites.includes(p.id) ? 'fill-red-500 text-red-500' : 'text-neutral-400'} /></button>
                </div>
                <div className="flex gap-4 mt-4 font-data text-sm">
                  <span className="flex items-center gap-1 text-green-400"><TrendingUp size={16} /> +{p.trendPercent}%</span>
                  <span className="flex items-center gap-1 text-[#d4af37]"><Flame size={16} /> Score {p.opalScore}/100</span>
                  <span>{p.reachDisplay} vues</span>
                </div>
                <div className="flex justify-between mt-4 bg-black/40 rounded-xl p-3 font-data text-sm">
                  <span>Achat<br /><b>{p.priceBuy}€</b></span><span>Vente<br /><b>{p.priceSell}€</b></span><span className="text-[#d4af37]">Marge<br /><b>+{p.netMargin}€</b></span>
                </div>
                <button onClick={() => setSelected(p)} className="w-full mt-4 bg-[#d4af37] text-black font-bold py-3 rounded-xl">Voir l'analyse complète</button>
              </div>
            </div>
          ))}
        </div>
      </>)}

      <nav className="fixed bottom-0 left-0 right-0 bg-black/95 border-t border-white/10 flex justify-around py-3 z-50">
        {[
          {k:'home',label:'Accueil',Icon:Home},
          {k:'tendances',label:'Tendances',Icon:BarChart3},
          {k:'favoris',label:'Favoris',Icon:Heart},
          {k:'profil',label:'Profil',Icon:User},
        ].map(({k,label,Icon}) => (
          <button key={k} onClick={() => setTab(k as any)} className={`flex flex-col items-center text-xs ${tab===k ? 'text-[#d4af37]' : 'text-neutral-400'}`}>
            <Icon size={22} />{label}
          </button>
        ))}
      </nav>
    </div>
  );
}
