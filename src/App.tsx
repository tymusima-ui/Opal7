import { useState } from 'react';
import { TrendingUp, Flame, Heart, Search, Crown, Home, BarChart3, User, ArrowLeft, Lock } from 'lucide-react';
import { products } from './data';
import type { Product } from './types';
const WA = '237652607363';
export default function App() {
  const [favs, setFavs] = useState<string[]>([]);
  const [q, setQ] = useState('');
  const [tab, setTab] = useState('home');
  const [sel, setSel] = useState<Product | null>(null);
  const [plan, setPlan] = useState(localStorage.getItem('opal7_plan') || 'GRATUIT');
  const [code, setCode] = useState('');
  const premium = plan !== 'GRATUIT';
  const unlock = () => {
    const codes: any = { 'OPAL7-K92X': 'STARTER', 'OPAL7-M47Q': 'PRO', 'OPAL7-Z81V': 'PRO MAX' };
    const f = codes[code.trim().toUpperCase()];
    if (f) { setPlan(f); localStorage.setItem('opal7_plan', f); alert('Bienvenue en ' + f); setTab('home'); }
    else alert('Code incorrect');
  };
  const toggle = (id: string) => setFavs(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);
  let list = products.filter(p => p.name.toLowerCase().includes(q.toLowerCase()));
  if (tab === 'favoris') list = list.filter(p => favs.includes(p.id));
  if (tab === 'tendances') list = [...list].sort((a, b) => b.trendPercent - a.trendPercent);
  if (sel) return (
    <div className="min-h-screen bg-[#08080a] text-white max-w-3xl mx-auto pb-10 relative">
      <img src={sel.image} className="h-72 w-full object-cover" />
      <button onClick={() => setSel(null)} className="absolute top-4 left-4 bg-black/70 p-2 rounded-full"><ArrowLeft /></button>
      <div className="p-5">
        <p className="text-[#d4af37] text-sm">{sel.category} • Score {sel.opalScore}/100</p>
        <h1 className="text-3xl font-bold mt-2">{sel.name}</h1>
        <p className="text-neutral-400 mt-3">{sel.recommendationWhy}</p>
        <div className="grid grid-cols-3 gap-3 mt-6 text-center">
          <div className="bg-white/5 rounded-xl p-3">Tendance<br /><b className="text-green-400">+{sel.trendPercent}%</b></div>
          <div className="bg-white/5 rounded-xl p-3">Achat<br /><b>{sel.priceBuy}€</b></div>
          <div className="bg-white/5 rounded-xl p-3">Marge<br /><b className="text-[#d4af37]">+{sel.netMargin}€</b></div>
        </div>
        <h3 className="font-bold mt-6">Angle pub</h3>
        <p className="text-neutral-300 mt-1">"{sel.adAngle}"</p>
        <p className="text-neutral-300 mt-3">{sel.targetAudience} • {sel.reachDisplay} vues</p>
        {(plan === 'PRO' || plan === 'PRO MAX') && <p className="mt-5 text-neutral-300"><b className="text-[#d4af37]">Script PRO :</b> Hook "{sel.adAngle}" puis problème, produit, résultat, lien en bio.</p>}
        {plan === 'PRO MAX' && <p className="mt-5 text-neutral-300"><b className="text-[#d4af37]">PRO MAX :</b> Vends à {sel.priceSell}€, budget test 5€/jour x 3 jours.</p>}
        <button onClick={() => toggle(sel.id)} className="w-full mt-7 bg-[#d4af37] text-black font-bold py-3 rounded-xl">{favs.includes(sel.id) ? 'Retirer des favoris' : 'Ajouter aux favoris'}</button>
      </div>
    </div>
  );
  const plans = [
    { n: 'STARTER', p: '5 000', e: '7,99 €', u: '8,99 $', f: ['10 produits / semaine', 'Score OPAL + marges', 'Favoris illimités'] },
    { n: 'PRO', p: '19 000', e: '29,99 €', u: '32,99 $', f: ['Tout Starter', 'Scripts vidéo', 'Connexion Shopify', 'Angles pub'] },
    { n: 'PRO MAX', p: '30 000', e: '45,99 €', u: '49,99 $', f: ['Tout Pro', 'Prix de revente calculé', 'Budget pub conseillé', 'Conseils prioritaires'] },
  ];
  return (
    <div className="min-h-screen bg-[#08080a] text-white p-5 max-w-6xl mx-auto pb-28">
      <header className="flex justify-between py-4">
        <div className="flex gap-2 items-center"><Crown className="text-[#d4af37]" /><h1 className="text-3xl font-bold gold-gradient-text">OPAL7</h1></div>
        <span className="text-xs border gold-border text-[#d4af37] px-3 py-1 rounded-full">{plan}</span>
      </header>
      {tab === 'profil' ? (
        <div className="max-w-2xl mx-auto mt-6">
          <h2 className="text-2xl font-bold text-center">Choisis ton mode OPAL7</h2>
          <div className="card-luxury rounded-3xl p-6 mt-6">
            <p className="font-bold">Tu as payé ? Entre ton code</p>
            <div className="flex gap-2 mt-3">
              <input value={code} onChange={e => setCode(e.target.value)} placeholder="OPAL7-XXXX" className="flex-1 bg-black/50 border border-white/10 rounded-xl px-4 py-3 uppercase" />
              <button onClick={unlock} className="bg-[#d4af37] text-black font-bold px-5 rounded-xl">OK</button>
            </div>
          </div>
          {plans.map(x => (
            <div key={x.n} className="card-luxury gold-glow rounded-3xl p-6 mt-6">
              <p className="text-[#d4af37] font-bold">{x.n}</p>
              <p className="text-4xl font-bold mt-2">{x.p} <span className="text-lg">FCFA / mois</span></p>
              <p className="text-sm text-neutral-400">🇪🇺 {x.e} • 🌍 {x.u}</p>
              <ul className="mt-4 space-y-2 text-sm">{x.f.map(f => <li key={f}>✅ {f}</li>)}</ul>
              <a href={'https://wa.me/' + WA + '?text=Je%20veux%20OPAL7%20' + x.n} target="_blank" className="block text-center mt-6 bg-[#d4af37] text-black font-bold py-3 rounded-xl">Choisir {x.n}</a>
            </div>
          ))}
        </div>
      ) : (<>
        <h2 className="text-3xl mt-6">Prédis les produits <span className="gold-gradient-text">gagnants.</span></h2>
        <div className="flex gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-3 mt-6">
          <Search size={18} /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Chercher..." className="bg-transparent outline-none w-full" />
        </div>
        <div className="grid md:grid-cols-2 gap-5 mt-6">
          {list.map((p, i) => {
            const locked = !premium && tab !== 'favoris' && i >= 3;
            return (
              <div key={p.id} className="card-luxury rounded-2xl overflow-hidden relative">
                {locked && <div className="absolute inset-0 z-10 bg-black/70 flex flex-col items-center justify-center p-5 text-center"><Lock className="text-[#d4af37]" size={36} /><p className="font-bold mt-2">Produit Premium</p><button onClick={() => setTab('profil')} className="mt-4 bg-[#d4af37] text-black font-bold px-5 py-2 rounded-xl">Voir les prix</button></div>}
                <img src={p.image} className="h-52 w-full object-cover" onClick={() => !locked && setSel(p)} />
                <div className="p-5">
                  <div className="flex justify-between"><div><p className="text-xs text-[#d4af37]">{p.category}</p><h3 className="font-bold mt-1">{p.name}</h3></div>
                  <button onClick={() => toggle(p.id)}><Heart className={favs.includes(p.id) ? 'fill-red-500 text-red-500' : 'text-neutral-400'} /></button></div>
                  <div className="flex gap-4 mt-4 text-sm"><span className="text-green-400 flex gap-1"><TrendingUp size={16} />+{p.trendPercent}%</span><span className="text-[#d4af37] flex gap-1"><Flame size={16} />{p.opalScore}/100</span><span>{p.reachDisplay} vues</span></div>
                  <button onClick={() => locked ? setTab('profil') : setSel(p)} className="w-full mt-4 bg-[#d4af37] text-black font-bold py-3 rounded-xl">{locked ? 'Débloquer' : "Voir l'analyse"}</button>
                </div>
              </div>
            );
          })}
        </div>
        {list.length === 0 && <p className="text-center text-neutral-500 mt-16">Aucun produit ici.</p>}
      </>)}
      <nav className="fixed bottom-0 left-0 right-0 bg-black/95 border-t border-white/10 flex justify-around py-3 z-50">
        {[{ k: 'home', l: 'Accueil', I: Home }, { k: 'tendances', l: 'Tendances', I: BarChart3 }, { k: 'favoris', l: 'Favoris', I: Heart }, { k: 'profil', l: 'Profil', I: User }].map(({ k, l, I }) => (
          <button key={k} onClick={() => setTab(k)} className={'flex flex-col items-center text-xs ' + (tab === k ? 'text-[#d4af37]' : 'text-neutral-400')}><I size={22} />{l}</button>
        ))}
      </nav>
    </div>
  );
}
