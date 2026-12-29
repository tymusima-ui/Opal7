import { useState } from 'react';
import { TrendingUp, Flame, Heart, Search, Crown, Home, BarChart3, User, ArrowLeft, Lock } from 'lucide-react';
import { products } from './data';
import type { Product } from './types';

const WHATSAPP = '237652607363';

export default function App() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<'home' | 'tendances' | 'favoris' | 'profil'>('home');
  const [selected, setSelected] = useState<Product | null>(null);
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
          <div className="bg-white/5 rounded-xl p-3
