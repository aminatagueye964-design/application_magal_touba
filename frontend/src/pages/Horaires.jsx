


import Navbar from '../components/Navbar';
import { useEffect, useState } from 'react';
import API_BASE_URL from '../api';

export default function Horaires() {
  const [horaires, setHoraires] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Suppression (optionnelle, selon API)
  const handleDelete = (id) => {
    if (!window.confirm('Supprimer cet horaire ?')) return;
    fetch(`${API_BASE_URL}/horaires/${id}`, { method: 'DELETE' })
      .then(() => fetchHoraires())
      .catch(err => setError(err.message));
  };

  // Chargement des horaires
  const [form, setForm] = useState({ nom: '', heure: '' });
  const [adding, setAdding] = useState(false);

  const fetchHoraires = () => {
    setLoading(true);
    fetch(`${API_BASE_URL}/horaires`)
      .then(res => res.json())
      .then(data => setHoraires(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchHoraires();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setAdding(true);
    fetch(`${API_BASE_URL}/horaires`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
      .then(res => res.json())
      .then(() => {
        setForm({ nom: '', heure: '' });
        fetchHoraires();
      })
      .catch(err => setError(err.message))
      .finally(() => setAdding(false));
  };

  return (
    <div style={{ background: '#f6f8fa', minHeight: '100vh', padding: 0 }}>
      <Navbar />
      <div style={{ width: '100%', padding: 32 }}>
        <h1 style={{ color: '#2d3748', fontWeight: 700, fontSize: 28, marginBottom: 24, textAlign: 'center' }}>Horaires de prière</h1>
        <div style={{ maxWidth: 600, margin: '0 auto', marginBottom: 32 }}>
          <form onSubmit={handleSubmit} style={{ background: '#fff', borderRadius: 12, boxShadow: '0 1px 6px #0001', padding: 24, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <input
              type="text"
              placeholder="Nom de la prière"
              value={form.nom}
              onChange={e => setForm(f => ({ ...f, nom: e.target.value }))}
              required
              style={{ padding: 10, borderRadius: 6, border: '1px solid #cbd5e1', flex: 2, fontSize: 16 }}
            />
            <input
              type="time"
              placeholder="Heure"
              value={form.heure}
              onChange={e => setForm(f => ({ ...f, heure: e.target.value }))}
              required
              style={{ padding: 10, borderRadius: 6, border: '1px solid #cbd5e1', flex: 1, fontSize: 16 }}
            />
            <button type="submit" disabled={adding} style={{ padding: '10px 22px', borderRadius: 6, background: '#3182ce', color: '#fff', border: 'none', fontWeight: 600, fontSize: 16 }}>Ajouter</button>
          </form>
        </div>
        <div style={{ background: '#fff', borderRadius: 12, boxShadow: '0 1px 6px #0001', padding: 0, overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#f1f5f9' }}>
                <th style={{ padding: 12, borderBottom: '1px solid #e2e8f0', textAlign: 'left' }}>Nom</th>
                <th style={{ padding: 12, borderBottom: '1px solid #e2e8f0', textAlign: 'left' }}>Heure</th>
                <th style={{ padding: 12, borderBottom: '1px solid #e2e8f0' }}></th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(horaires) && horaires.length > 0 ? (
                horaires.map((h) => (
                  <tr key={h.id}>
                    <td style={{ padding: 10, borderBottom: '1px solid #e2e8f0' }}>{h.nom}</td>
                    <td style={{ padding: 10, borderBottom: '1px solid #e2e8f0' }}>{h.heure}</td>
                    <td style={{ padding: 10, borderBottom: '1px solid #e2e8f0' }}>
                      <button onClick={() => handleDelete(h.id)} style={{ background: '#e53e3e', color: '#fff', border: 'none', borderRadius: 6, padding: '6px 14px', fontWeight: 500, cursor: 'pointer' }}>Supprimer</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} style={{ padding: 16, textAlign: 'center', color: '#888' }}>Aucun horaire trouvé.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
