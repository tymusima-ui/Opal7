import { useState } from 'react';

type Item = {
  title?: string;
  name?: string;
  username?: string;
  description?: string;
  platform?: string;
  url?: string;
};

export default function ScanSocial() {
  const [q, setQ] = useState('');
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function scan() {
    if (!q.trim()) return;
    setLoading(true);
    setError('');
    setItems([]);

    try {
      const res = await fetch('/api/scan');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erreur du scan');
      setItems((data.videos || []).map((v: any) => ({ title: '@' + (v.author || 'tiktok') + ' • ' + (v.views || 0) + ' vues', description: v.desc, url: v.link })));
    } catch (e: any) {
      setError(e.message || 'Impossible de scanner pour le moment');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section style={{ background: '#050816', color: 'white', padding: 24, fontFamily: 'Arial, sans-serif', borderRadius: 20, margin: 16 }}>
      <h2 style={{ fontSize: 32, marginBottom: 8 }}>Scan Social</h2>
      <p style={{ opacity: 0.8, marginBottom: 24 }}>Entre un pseudo TikTok, Instagram ou YouTube.</p>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && scan()}
          placeholder="Exemple : @pseudo"
          style={{ flex: 1, minWidth: 220, padding: 14, borderRadius: 12, border: '1px solid #333', background: '#111827', color: 'white' }}
        />
        <button
          onClick={scan}
          disabled={loading}
          style={{ padding: '14px 22px', borderRadius: 12, border: 'none', background: '#7c3aed', color: 'white', fontWeight: 'bold' }}
        >
          {loading ? 'Scan...' : 'Scanner'}
        </button>
      </div>

      {error && <p style={{ color: '#f87171', marginTop: 20 }}>{error}</p>}

      <div style={{ marginTop: 24, display: 'grid', gap: 12 }}>
        {items.map((item, i) => (
          <div key={i} style={{ background: '#111827', padding: 16, borderRadius: 14 }}>
            <strong>{item.title || item.name || item.username || 'Résultat'}</strong>
            <p style={{ opacity: 0.8 }}>{item.description || item.platform || ''}</p>
            {item.url && (
              <a href={item.url} target="_blank" rel="noreferrer" style={{ color: '#a78bfa' }}>
                Ouvrir le profil
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
