

import Navbar from '../components/Navbar';
import { useEffect, useState } from 'react';
import API_BASE_URL from '../api';

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({ titre: '', message: '' });
  const [adding, setAdding] = useState(false);

  const fetchNotifications = () => {
    setLoading(true);
    fetch(`${API_BASE_URL}/notifications`)
      .then(res => {
        if (!res.ok) throw new Error('Erreur lors du chargement');
        return res.json();
      })
      .then(data => {
        setNotifications(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  // Ajouter une notification
  const handleSubmit = (e) => {
    e.preventDefault();
    setAdding(true);
    fetch(`${API_BASE_URL}/notifications`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
      .then(res => {
        if (!res.ok) throw new Error('Erreur lors de l\'ajout');
        return res.json();
      })
      .then(() => {
        setForm({ titre: '', message: '' });
        fetchNotifications();
      })
      .catch(err => setError(err.message))
      .finally(() => setAdding(false));
  };

  // Supprimer une notification (si l'API le permet)
  const handleDelete = (id) => {
    if (!window.confirm('Supprimer cette notification ?')) return;
    fetch(`${API_BASE_URL}/notifications/${id}`, { method: 'DELETE' })
      .then(() => fetchNotifications())
      .catch(err => setError(err.message));
  };

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>Erreur : {error}</p>;

  return (
    <div style={{ background: '#f6f8fa', minHeight: '100vh', padding: 0 }}>
      <Navbar />
      <div style={{ width: '100%', padding: 32 }}>
        <h1 style={{ color: '#2d3748', fontWeight: 700, fontSize: 28, marginBottom: 24, textAlign: 'center' }}>Notifications</h1>
        <div style={{ maxWidth: 600, margin: '0 auto', marginBottom: 32 }}>
          <form onSubmit={handleSubmit} style={{ background: '#fff', borderRadius: 12, boxShadow: '0 1px 6px #0001', padding: 24, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <input
              type="text"
              placeholder="Titre"
              value={form.titre}
              onChange={e => setForm(f => ({ ...f, titre: e.target.value }))}
              required
              style={{ padding: 10, borderRadius: 6, border: '1px solid #cbd5e1', flex: 1, fontSize: 16 }}
            />
            <input
              type="text"
              placeholder="Message"
              value={form.message}
              onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              required
              style={{ padding: 10, borderRadius: 6, border: '1px solid #cbd5e1', flex: 2, fontSize: 16 }}
            />
            <button type="submit" disabled={adding} style={{ padding: '10px 22px', borderRadius: 6, background: '#3182ce', color: '#fff', border: 'none', fontWeight: 600, fontSize: 16 }}>Ajouter</button>
          </form>
        </div>
        <div style={{ background: '#fff', borderRadius: 12, boxShadow: '0 1px 6px #0001', padding: 0, overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#f1f5f9' }}>
                <th style={{ padding: 12, borderBottom: '1px solid #e2e8f0', textAlign: 'left' }}>Titre</th>
                <th style={{ padding: 12, borderBottom: '1px solid #e2e8f0', textAlign: 'left' }}>Message</th>
                <th style={{ padding: 12, borderBottom: '1px solid #e2e8f0' }}></th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(notifications) && notifications.length > 0 ? (
                notifications.map((n) => (
                  <tr key={n.id}>
                    <td style={{ padding: 10, borderBottom: '1px solid #e2e8f0' }}>{n.titre || n.title}</td>
                    <td style={{ padding: 10, borderBottom: '1px solid #e2e8f0' }}>{n.message}</td>
                    <td style={{ padding: 10, borderBottom: '1px solid #e2e8f0' }}>
                      <button onClick={() => handleDelete(n.id)} style={{ background: '#e53e3e', color: '#fff', border: 'none', borderRadius: 6, padding: '6px 14px', fontWeight: 500, cursor: 'pointer' }}>Supprimer</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} style={{ padding: 16, textAlign: 'center', color: '#888' }}>Aucune notification trouvée.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
