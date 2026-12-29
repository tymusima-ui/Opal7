'use client';
import { useState } from 'react';

export default function ScanSocial() {
  const [q, setQ] = useState('');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function scan() {
    if (!q.trim()) return;
    setLoading(true);
    setError('');
    setItems([]);

    try {
      const res = await fetch('/api/scan-social?q=' + encodeURIComponent(q.trim()));
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Erreur du scan');

      setItems(data.items || []);
    } catch (e) {
      setError(e.message || 'Impossible de scanner pour le moment');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ minHeight: '100vh', background: '#050816', color: 'white', padding: 24, fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ fontSize: 32, marginBottom: 8 }}>Scan Social</h1>
      <p style={{ opacity: 0.8, marginBottom: 24 }}>Entre un pseudo TikTok, Instagram ou YouTube.</p>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <input
          value={q}
          onChange={(e) => setQ
