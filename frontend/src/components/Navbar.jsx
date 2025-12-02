import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={{
      width: '100vw',
      left: 0,
      top: 0,
      position: 'relative',
      background: '#2d3748',
      color: '#fff',
      padding: '16px 0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 2px 8px #0002',
      marginBottom: 32,
      zIndex: 1000
    }}>
      <div style={{ fontWeight: 700, fontSize: 22, paddingLeft: 32 }}>
        MonEspace
      </div>
      <div style={{ display: 'flex', gap: 24, paddingRight: 32 }}>
        <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontWeight: 500 }}>Accueil</Link>
        <Link to="/pelerins" style={{ color: '#fff', textDecoration: 'none', fontWeight: 500 }}>Pèlerins</Link>
        <Link to="/horaires" style={{ color: '#fff', textDecoration: 'none', fontWeight: 500 }}>Horaires</Link>
        <Link to="/points" style={{ color: '#fff', textDecoration: 'none', fontWeight: 500 }}>Points</Link>
        <Link to="/notifications" style={{ color: '#fff', textDecoration: 'none', fontWeight: 500 }}>Notifications</Link>
      </div>
    </nav>
  );
}
