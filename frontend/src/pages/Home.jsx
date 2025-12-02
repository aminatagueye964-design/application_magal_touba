

import { useEffect, useState } from 'react';

import Navbar from '../components/Navbar';
import API_BASE_URL from '../api';

export default function Home() {
  const [horaires, setHoraires] = useState([]);
  const [points, setPoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([
      fetch(`${API_BASE_URL}/horaires`).then(res => res.ok ? res.json() : []),
      fetch(`${API_BASE_URL}/points`).then(res => res.ok ? res.json() : [])
    ])
      .then(([horairesData, pointsData]) => {
        setHoraires(horairesData);
        setPoints(pointsData);
        setLoading(false);
      })
      .catch(() => {
        setError('Erreur lors du chargement des données');
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: 0, minHeight: '100vh', background: '#f6f8fa' }}>
      <Navbar />
      <div style={{ padding: 32 }}>
        <h1 style={{ color: '#2d3748', fontWeight: 700, fontSize: 32, marginBottom: 8, textAlign: 'center' }}>Bienvenue 👋</h1>
        <p style={{ color: '#4a5568', marginBottom: 32, textAlign: 'center' }}>Vous êtes connecté. Retrouvez ici les informations essentielles de votre espace utilisateur.</p>

        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', width: '100%' }}>
          <div style={{ flex: 1, minWidth: 320, background: '#f0f4f8', borderRadius: 12, padding: 24, boxShadow: '0 1px 6px #0001', width: '100%' }}>
            <h2 style={{ color: '#3182ce', fontSize: 22, marginBottom: 16 }}>🕋 Heures de prière</h2>
            {loading ? <p>Chargement...</p> : error ? <p style={{color:'red'}}>{error}</p> : (
              <div style={{ display: 'flex', flexDirection: 'row', gap: 16, flexWrap: 'wrap', width: '100%' }}>
                {Array.isArray(horaires) && horaires.length > 0 ? (
                  horaires.map((h) => (
                    <div key={h.id} style={{ background: '#e2e8f0', borderRadius: 10, boxShadow: '0 1px 4px #0001', padding: 16, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minWidth: 180, flex: '1 1 180px', marginBottom: 8 }}>
                      <div style={{ fontWeight: 600, fontSize: 18 }}>{h.nom}</div>
                      <div style={{ color: '#2b6cb0', fontWeight: 700, fontSize: 18 }}>{h.heure}</div>
                    </div>
                  ))
                ) : (
                  <div style={{ background: '#e2e8f0', borderRadius: 10, padding: 16, width: '100%' }}>Aucune heure trouvée.</div>
                )}
              </div>
            )}
          </div>
          <div style={{ flex: 1, minWidth: 320, background: '#f0f4f8', borderRadius: 12, padding: 24, boxShadow: '0 1px 6px #0001', width: '100%' }}>
            <h2 style={{ color: '#38a169', fontSize: 22, marginBottom: 16 }}>📍 Points d'intérêt</h2>
            {loading ? <p>Chargement...</p> : error ? <p style={{color:'red'}}>{error}</p> : (
              <div style={{ display: 'flex', flexDirection: 'row', gap: 16, flexWrap: 'wrap', width: '100%' }}>
                {Array.isArray(points) && points.length > 0 ? (
                  points.map((p) => (
                    <div key={p.id} style={{ background: '#e2e8f0', borderRadius: 10, boxShadow: '0 1px 4px #0001', padding: 16, fontWeight: 600, fontSize: 18, minWidth: 180, flex: '1 1 180px', marginBottom: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {p.nom}
                    </div>
                  ))
                ) : (
                  <div style={{ background: '#e2e8f0', borderRadius: 10, padding: 16, width: '100%' }}>Aucun point trouvé.</div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
