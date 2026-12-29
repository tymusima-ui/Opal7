'use client';
import { useState } from 'react';

export default function ScanSocial() {
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');

  async function scan() {
    setLoading(true);
    setError('');
    setItems([]);
    try {
      const res = await fetch('/api/scan');
      const data = await res.json();
      if (!res.ok || data.ok === false) {
        setError(data.error || 'Erreur pendant le scan');
      } else {
        const list = data.products || data.items || data.data || data.results || [];
        setItems(Array.isArray(list) ? list : []);
        if (!list.length) setError('Scan terminé, aucun produit trouvé');
      }
    } catch (e) {
      setError('Impossible de contacter le scan');
    }
    setLoading(false);
  }

  return (
    <main style={{ padding: 20, fontFamily: 'sans-serif', background: '#0a0a0a', color: '#fff', minHeight: '100vh' }}>
      <h1>Scan Social</h1>
      <p>Opal7 scanne TikTok pour trouver les produits qui buzzent.</p>
      <button onClick={scan} disabled={loading} style={{ padding: '14px 22px', fontSize: 18, borderRadius: 12, border: 'none', background: '#fff', color: '#000', fontWeight: 'bold' }}>
        {loading ? 'Scan en cours...' : 'Lancer le
