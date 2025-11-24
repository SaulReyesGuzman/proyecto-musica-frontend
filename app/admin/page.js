"use client";
import { useState, useEffect } from 'react';
import api from '../../lib/api';
import { Trash2, User, Music, Shield, Mic2, Headphones } from 'lucide-react';

export default function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [songs, setSongs] = useState([]);
  const [activeTab, setActiveTab] = useState('songs'); 
  
  // 👇 NUEVO ESTADO: Para filtrar usuarios ('all', 'admin', 'artist', 'user')
  const [filterRole, setFilterRole] = useState('all');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const resSongs = await api.get('/songs');
      setSongs(resSongs.data);
      
      const resUsers = await api.get('/users');
      setUsers(resUsers.data);
    } catch (error) {
      console.error("Error cargando datos admin");
    }
  };

  const handleDeleteSong = async (id) => {
    if (!confirm("⚠️ ¿ADMIN, seguro que quieres eliminar esta canción?")) return;
    try {
      await api.delete(`/songs/${id}`);
      setSongs(songs.filter(s => s.id !== id));
      alert("Canción eliminada.");
    } catch (error) {
      alert("Error al borrar.");
    }
  };

  // 👇 LÓGICA DE FILTRADO 👇
  // Si el filtro es 'all', mostramos todos. Si no, filtramos por el rol.
  const filteredUsers = filterRole === 'all' 
    ? users 
    : users.filter(user => user.role === filterRole);

  return (
    <div style={{ padding: '40px', paddingBottom: '100px' }}>
      <h1>⚡ Panel de Control (Administrador)</h1>
      
      {/* Pestañas Principales */}
      <div style={{ display: 'flex', gap: '20px', margin: '30px 0' }}>
        <button 
          onClick={() => setActiveTab('songs')}
          style={{
            background: activeTab === 'songs' ? 'white' : '#333',
            color: activeTab === 'songs' ? 'black' : 'white',
            padding: '10px 20px', borderRadius: '20px', border: 'none', cursor: 'pointer', fontWeight: 'bold', display: 'flex', gap: '10px'
          }}
        >
          <Music size={18} /> Gestión de Canciones ({songs.length})
        </button>
        
        <button 
          onClick={() => setActiveTab('users')}
          style={{
            background: activeTab === 'users' ? 'white' : '#333',
            color: activeTab === 'users' ? 'black' : 'white',
            padding: '10px 20px', borderRadius: '20px', border: 'none', cursor: 'pointer', fontWeight: 'bold', display: 'flex', gap: '10px'
          }}
        >
          <User size={18} /> Gestión de Usuarios ({users.length})
        </button>
      </div>

      {/* --- VISTA DE CANCIONES --- */}
      {activeTab === 'songs' && (
        <div style={{ background: '#181818', borderRadius: '8px', padding: '20px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #333', color: '#b3b3b3' }}>
                <th style={{ padding: '10px' }}>ID</th>
                <th>Título</th>
                <th>Artista</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {songs.map(song => (
                <tr key={song.id} style={{ borderBottom: '1px solid #282828' }}>
                  <td style={{ padding: '15px 10px' }}>{song.id}</td>
                  <td>{song.title}</td>
                  <td>{song.artist}</td>
                  <td>
                    <button onClick={() => handleDeleteSong(song.id)} style={{ background: '#ff4d4d', border: 'none', padding: '8px', borderRadius: '4px', cursor: 'pointer', color: 'white' }}>
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* --- VISTA DE USUARIOS (CON FILTROS) --- */}
      {activeTab === 'users' && (
        <div>
          
          {/* 👇 BOTONES DE FILTRO 👇 */}
          <div style={{display: 'flex', gap: '10px', marginBottom: '20px'}}>
            <button onClick={() => setFilterRole('all')} style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #333', background: filterRole === 'all' ? 'white' : 'transparent', color: filterRole === 'all' ? 'black' : '#b3b3b3', cursor: 'pointer'}}>
               Todos
            </button>
            <button onClick={() => setFilterRole('admin')} style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #ff4d4d', background: filterRole === 'admin' ? '#ff4d4d' : 'transparent', color: 'white', cursor: 'pointer', display: 'flex', gap: '5px'}}>
               <Shield size={16}/> Admins
            </button>
            <button onClick={() => setFilterRole('artist')} style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #1DB954', background: filterRole === 'artist' ? '#1DB954' : 'transparent', color: 'white', cursor: 'pointer', display: 'flex', gap: '5px'}}>
               <Mic2 size={16}/> Artistas
            </button>
            <button 
              onClick={() => setFilterRole('user')} 
              style={{ 
                padding: '8px 16px', 
                borderRadius: '8px', 
                border: '1px solid #FFC107', /* Borde Amarillo */
                background: filterRole === 'user' ? '#FFC107' : 'transparent', /* Fondo Amarillo */
                color: filterRole === 'user' ? 'black' : 'white', /* Texto Negro para contraste */
                cursor: 'pointer', 
                display: 'flex', 
                gap: '5px'
              }}
            >
               <Headphones size={16}/> Oyentes
            </button>
          </div>

          {/* TABLA FILTRADA */}
          <div style={{ background: '#181818', borderRadius: '8px', padding: '20px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #333', color: '#b3b3b3' }}>
                  <th style={{ padding: '10px' }}>ID</th>
                  <th>Nombre</th>
                  <th>Email</th>
                  <th>Rol</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map(user => (
                  <tr key={user.id} style={{ borderBottom: '1px solid #282828' }}>
                    <td style={{ padding: '15px 10px' }}>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`role-badge ${
                          user.role === 'artist' ? 'badge-artist' : 
                          user.role === 'admin' ? 'badge-admin' : 'badge-user'
                      }`}>
                          {user.role.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredUsers.length === 0 && (
               <p style={{textAlign: 'center', color: '#555', marginTop: '20px'}}>No hay usuarios de este tipo.</p>
            )}
          </div>
        </div>
      )}

    </div>
  );
}