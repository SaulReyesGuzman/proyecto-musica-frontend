"use client";
import Link from 'next/link';
import { Home, Search, Library, PlusSquare, Settings, LogOut, Heart, Mic2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import api from '../lib/api';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const pathname = usePathname();
  const [playlists, setPlaylists] = useState([]);
  const [userRole, setUserRole] = useState('user');

  if (pathname === '/login' || pathname === '/register') {
    return null;
  }

  useEffect(() => {
    const userStored = localStorage.getItem('user');
    if (userStored) {
      const user = JSON.parse(userStored);
      setUserRole(user.role);
    }

    const fetchPlaylists = async () => {
      try {
        const res = await api.get('/playlists');
        setPlaylists(res.data);
      } catch (error) {
        console.error("Error cargando playlists", error);
      }
    };
    
    if (localStorage.getItem('token')) {
      fetchPlaylists();
    }
  }, []);

  const createPlaylist = async () => {
    const name = prompt("Nombre de la nueva playlist:");
    if (!name) return;

    try {
      const res = await api.post('/playlists', { name });
      setPlaylists([...playlists, res.data]); 
    } catch (error) {
      alert("Error al crear playlist");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/login';
  };

  return (
    <div className="sidebar">
      <div className="logo">
        <h2>🎧 MiMusic</h2>
        
        <span className={`role-badge ${
          userRole === 'artist' ? 'badge-artist' : 
          userRole === 'admin' ? 'badge-admin' : 'badge-user'
        }`}>
          {userRole === 'artist' ? 'Artista Verificado' : 
           userRole === 'admin' ? 'Administrador' : 'Oyente'}
        </span>
      </div>

      <nav className="nav-menu">
        <Link href="/" className="nav-item">
          <Home size={24} /> Inicio
        </Link>
        
        <Link href="/search" className="nav-item">
          <Search size={24} /> Buscar
        </Link>

        {/* SECCIÓN DE ARTISTA (UNIFICADA) */}
        {userRole === 'artist' && (
          <>
            <Link href="/upload" className="nav-item" style={{color: '#1DB954'}}>
              <PlusSquare size={24} /> Subir Música
            </Link>
            
            <Link href="/uploaded" className="nav-item" style={{color: 'white'}}>
              <Mic2 size={24} /> Mis Canciones
            </Link>
          </>
        )}

        {/* SECCIÓN DE ADMIN (AQUÍ USAMOS SETTINGS) 👇 */}
        {userRole === 'admin' && (
          <Link href="/admin" className="nav-item" style={{color: '#ff4d4d'}}>
            <Settings size={24} /> Panel Admin
          </Link>
        )}

        <button onClick={handleLogout} className="nav-item" style={{background:'none', border:'none', cursor:'pointer', marginTop:'20px', color: '#b3b3b3'}}>
            <LogOut size={24} /> Cerrar Sesión
        </button>
      </nav>

      <div className="library-section">
        <div style={{marginBottom: '20px', paddingLeft: '5px'}}>
           <Link href="/favorites" className="nav-item" style={{opacity: 1}}>
              <div style={{
                  background: 'linear-gradient(135deg, #450af5, #8e8adb)', 
                  padding: '6px', borderRadius: '4px', display: 'flex'
              }}>
                  <Heart size={16} fill="white" color="white"/>
              </div>
              <span style={{fontWeight: 'bold', color: 'white'}}>Tus Me Gusta</span>
           </Link>
        </div>
        <div className="library-header">
          <span><Library size={20}/> Tu Biblioteca</span>
          <button onClick={createPlaylist} className="add-btn">+</button>
        </div>
        
        <ul className="playlist-list">
          {playlists.map(list => (
            <li key={list.id}>
              <Link href={`/playlists/${list.id}`} className="playlist-item">
                {list.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}