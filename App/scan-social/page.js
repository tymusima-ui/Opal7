import { useState } from 'react';

export default function ScanSocial() {
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<any[]>([]);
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
    } catch {
      setError('Impossible de contacter le scan');
    }
    setLoading(false);
  }

  return (
    <section style={{ padding: 20 }}>
      <h2>Scan Social</h2>
      <p>Opal7 scanne TikTok pour trouver les produits qui buzzent.</p>
      <button onClick={scan} disabled={loading}>
        {loading ? 'Scan en cours...' : 'Lancer le scan TikTok'}
      </button>
      {loading && <p>Patiente 30 à 60 secondes...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {items.map((p, i) => (
        <div key={i} style={{ border: '1px solid #333', padding: 12, marginTop: 12, borderRadius: 12 }}>
          <h3>{p.title || p.name || p.text || 'Produit TikTok'}</h3>
          <p>{p.description || p.desc || ''}</p>
          {(p.url || p.link) && <a href={p.url || p.link}>Voir sur TikTok</a>}
        </div>
      ))}
    </section>
  );
}
