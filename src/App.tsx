import { useState } from 'react';
import { TrendingUp, Flame, Heart, Search, Crown, Home, BarChart3, User, ArrowLeft, Lock } from 'lucide-react';
import { products } from './data';import ScanSocial from './ScanSocial';
import type { Product } from './types';

const WHATSAPP = '237652607363';

export default function App() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<'home' | 'tendances' | 'favoris' | 'profil'>('home');
  const [selected, setSelected] = useState<Portooduct | null>(null);
  const [plan, setPlan] = useState(localStorage.getItem('opal7_plan') || 'GRATUIT');
  const [code, setCode] = useState('');
  const isPremium = plan !== 'GRATUIT';

  const unlock = () => {
    const codes: Record<string, string> = { 'OPAL7-K92X': 'STARTER', 'OPAL7-M47Q': 'PRO', 'OPAL7-Z81V': 'PRO MAX' };
    const found = codes[code.trim().toUpperCase()];
    if (found) {
      setPlan(found);
      localStorage.setItem('opal7_plan', found);
      alert('Bienvenue en ' + found + ' ! Les 10 produits sont débloqués.');
      setTab('home');
    } else alert('Code incorrect. Vérifie le code reçu après paiement.');
  };

  const toggleFav = (id: string) =>
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);

  let list = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
  if (tab === 'favoris') list = list.filter(p => favorites.includes(p.id));
  if (tab === 'tendances') list = [...list].sort((a, b) => b.trendPercent - a.trendPercent);

  if (selected) return (
    <div className="min-h-screen bg-[#08080a] text-white max-w-3xl mx-auto pb-10 relative">
      <img src={selected.image} className="h-72 w-full object-cover" />
      <button onClick={() => setSelected(null)} className="absolute top-4 left-4 bg-black/70 p-2 rounded-full"><ArrowLeft /></button>
      <div className="p-5">
        <p className="text-[#d4af37] text-sm">{selected.category} • Score OPAL {selected.opalScore}/100</p>
        <h1 className="text-3xl font-bold mt-2">{selected.name}</h1>
        <p className="text-neutral-400 mt-3">{selected.recommendationWhy}</p>
        <div className="grid grid-cols-3 gap-3 mt-6 text-center">
          <div className="bg-white/5 rounded-xl p-3">Tendance<br /><b className="text-green-400">+{selected.trendPercent}%</b></div>
          <div className="bg-white/5 rounded-xl p-3">Demande<br /><b>{selected.demandPercent}%</b></div>
          <div className="bg-white/5 rounded-xl p-3">Concurrence<br /><b>{selected.competitionLevel}</b></div>
          <div className="bg-white/5 rounded-xl p-3">Achat<br /><b>{selected.priceBuy}€</b></div>
          <div className="bg-white/5 rounded-xl p-3">Vente<br /><b>{selected.priceSell}€</b></div>
          <div className="bg-white/5 rounded-xl p-3">Marge<br /><b className="text-[#d4af37]">+{selected.netMargin}€</b></div>
        </div>
        <h3 className="font-bold mt-6">Angle pub gagnant</h3>
        <p className="text-neutral-300 mt-1">"{selected.adAngle}"</p>
        <h3 className="font-bold mt-5">Audience</h3>
        <p className="text-neutral-300 mt-1">{selected.targetAudience} • {selected.reachDisplay} vues • {selected.monthlySearches.toLocaleString()} recherches/mois</p>
        {(plan === 'PRO' || plan === 'PRO MAX') && (<>
          <h3 className="font-bold mt-5 text-[#d4af37]">Script vidéo PRO</h3>
          <p className="text-neutral-300 mt-1">Hook 0-3s : "{selected.adAngle}"<br />3-10s : Montre le problème, puis le produit en action.<br />10-20s : Résultat + prix + "Lien en bio, stock limité."</p>
        </>)}
        {plan === 'PRO MAX' && (<>
          <h3 className="font-bold mt-5 text-[#d4af37]">Prix de revente PRO MAX</h3>
          <p className="text-neutral-300 mt-1">Vends à <b>{selected.priceSell}€</b>. Marge nette conseillée : <b>+{selected.netMargin}€</b> par vente. Budget pub test : 5€/jour pendant 3 jours.</p>
        </>)}
        <button onClick={() => toggleFav(selected.id)} className="w-full mt-7 bg-[#d4af37] text-black font-bold py-3 rounded-xl">
          {favorites.includes(selected.id) ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        </button>
      </div>
    </div>
  );

  const plans = [
    { name: 'STARTER', fcfa: '5 000', eur: '7,99 €', usd: '8,99 $', badge: '', features: ['10 produits gagnants / semaine', 'Analyse + Score OPAL', 'Marges achat / vente', 'Favoris illimités'] },
    { name: 'PRO', fcfa: '19 000', eur: '29,99 €', usd: '32,99 $', badge: 'POPULAIRE', features: ['Tout Starter', 'Scripts vidéo prêts à poster', 'Connexion Shopify à OPAL7', 'Conseils dropshipping', 'Angles pub + audiences'] },
    { name: 'PRO MAX', fcfa: '30 000', eur: '45,99 €', usd: '49,99 $', badge: 'COMPLET', features: ['Tout Pro', 'OPAL7 fixe ton prix de revente', 'Ex : acheté 25 000 → prix de vente idéal calculé', 'Budget pub + marge nette conseillés', 'Conseils personnalisés prioritaires'] },
  ];

  return (
    <div className="min-h-screen bg-[#08080a] text-white p-5 max-w-6xl mx-auto pb-28">
      <header className="flex items-center justify-between py-4">
        <div className="flex items-center gap-2"><Crown className="text-[#d4af37]" /><h1 className="text-3xl font-bold gold-gradient-text">OPAL7</h1></div>
        <span className="text-xs border gold-border text-[#d4af37] px-3 py-1 rounded-full">{plan}</span>
      </header>
<ScanSocial />
      {tab === 'profil' ? (
        <div className="mt-10 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-[#d4af37] text-black flex items-center justify-center text-3xl font-bold">O7</div>
            <h2 className="text-2xl font-bold mt-4">Choisis ton mode OPAL7</h2>
            <p className="text-neutral-400 mt-2">{favorites.length} favoris • Plan actuel : {plan}</p>
          </div>
          <div className="card-luxury rounded-3xl p-6 mt-6">
            <p className="font-bold">Tu as déjà payé ? Entre ton code</p>
            <div className="flex gap-2 mt-3">
              <input value={code} onChange={e => setCode(e.target.value)} placeholder="Ex : OPAL7-XXXX" className="flex-1 bg-black/50 border border-white/10 rounded-xl px-4 py-3 outline-none uppercase" />
              <button onClick={unlock} className="bg-[#d4af37] text-black font-bold px-5 rounded-xl">Débloquer</button>
            </div>
          </div>
          {plans.map(p => (
            <div key={p.name} className="card-luxury gold-glow rounded-3xl p-6 mt-6">
              {p.badge && <span className="text-xs bg-[#d4af37] text-black font-bold px-3 py-1 rounded-full">{p.badge}</span>}
              <p className="text-[#d4af37] font-bold tracking-widest mt-3">{p.name}</p>
              <p className="text-4xl font-bold mt-2">{p.fcfa} <span className="text-lg">FCFA / mois</span></p>
              <p className="text-sm text-neutral-400 mt-1">🇪🇺 {p.eur} • 🌍 {p.usd} / mois</p>
              <ul className="mt-5 space-y-2 text-sm">{p.features.map(f => <li key={f}>✅ {f}</li>)}</ul>
              <a href={`https://wa.me/${WHATSAPP}?text=Bonjour,%20je%20veux%20OPAL7%20${p.name}%20a%20${p.fcfa}%20FCFA/mois`} target="_blank" className="block text-center w-full mt-6 bg-[#d4af37] text-black font-bold py-3 rounded-xl">Choisir {p.name}</a>
            </div>
          ))}
          <p className="text-center text-xs text-neutral-500 mt-4">Orange Money • MTN MoMo • Carte bancaire</p>
        </div>
      ) : (<>
        <h2 className="text-2xl md:text-4xl mt-6 leading-tight">Arrête de tester les produits au hasard.<span className="gold-gradient-text block">Prédis les gagnants.</span></h2>
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-3 mt-6">
          <Search size={18} className="text-neutral-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Chercher un produit..." className="bg-transparent outline-none w-full" />
        </div>
        <p className="text-sm text-neutral-400 mt-4">{list.length} produit(s) {tab === 'favoris' ? 'en favoris' : tab === 'tendances' ? 'triés par tendance' : 'gagnants cette semaine'}</p>
        {list.length === 0 && <p className="text-center text-neutral-500 mt-16">Aucun produit ici pour le moment.<br />Clique sur le cœur d'un produit pour l'ajouter.</p>}
        <div className="grid md:grid-cols-2 gap-5 mt-4">
          {list.map((p, index) => {
            const locked = !isPremium && tab !== 'favoris' && index >= 3;
            return (
              <div key={p.id} className="card-luxury rounded-2xl overflow-hidden relative">
                {locked && (
                  <div className="absolute inset-0 z-10 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center text-center p-5">
                    <Lock className="text-[#d4af37]" size={36} />
                    <p className="font-bold mt-2">Produit Premium</p>
                    <p className="text-sm text-neutral-300">Débloque les 10 produits dès 5 000 FCFA/mois</p>
                    <button onClick={() => setTab('profil')} className="mt-4 bg-[#d4af37] text-black font-bold px-5 py-2 rounded-xl">Voir les prix</button>
                  </div>
                )}
                <img src={p.image} alt={p.name} className="h-52 w-full object-cover" onClick={() => !locked && setSelected(p)} />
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
                  <button onClick={() => locked ? setTab('profil') : setSelected(p)} className="w-full mt-4 bg-[#d4af37] text-black font-bold py-3 rounded-xl">
                    {locked ? 'Débloquer avec Premium' : "Voir l'analyse complète"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </>)}

      <nav className="fixed bottom-0 left-0 right-0 bg-black/95 border-t border-white/10 flex justify-around py-3 z-50">
        {[
          { k: 'home', label: 'Accueil', Icon: Home },
          { k: 'tendances', label: 'Tendances', Icon: BarChart3 },
          { k: 'favoris', label: 'Favoris', Icon: Heart },
          { k: 'profil', label: 'Profil', Icon: User },
        ].map(({ k, label, Icon }) => (
          <button key={k} onClick={() => setTab(k as any)} className={`flex flex-col items-center text-xs ${tab === k ? 'text-[#d4af37]' : 'text-neutral-400'}`}>
            <Icon size={22} />{label}
          </button>
        ))}
      </nav>
    </div>
  );
}
