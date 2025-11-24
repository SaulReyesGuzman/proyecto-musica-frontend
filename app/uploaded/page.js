"use client";
import { useDispatch } from 'react-redux';
import { playSong } from '../../store/playerSlice';
import { useEffect, useState } from 'react';
import api from '../../lib/api';
import { Mic2, Trash2 } from 'lucide-react';

export default function MyUploadedSongs() {
  const dispatch = useDispatch();
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    api.get('/my-songs')
      .then(res => setSongs(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("¿Borrar esta canción?")) return;
    try {
      await api.delete(`/songs/${id}`);
      setSongs(songs.filter(s => s.id !== id));
    } catch (error) { alert("Error al borrar."); }
  };

  return (
    <div style={{ padding: '20px', paddingBottom: '100px' }}>
      
      {/* Encabezado Artista */}
      <div style={{ display: 'flex', alignItems: 'end', gap: '20px', marginBottom: '30px' }}>
        <div style={{ 
            width: '200px', height: '200px', 
            background: 'linear-gradient(135deg, #1DB954, #104925)', 
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 60px rgba(0,0,0,.5)' 
        }}>
            <Mic2 size={80} color="white" />
        </div>
        <div>
          <p style={{fontSize: '14px', fontWeight: 'bold'}}>PANEL DE ARTISTA</p>
          {/* 👇 AQUÍ HICE EL CAMBIO 👇 */}
          <h1 style={{fontSize: '60px', margin: '10px 0', fontWeight: '900'}}>Mis Canciones</h1>
          <p style={{color: '#b3b3b3'}}>Canciones publicadas por ti • {songs.length} canciones</p>
        </div>
      </div>

      {/* Lista */}
      <div className="songs-grid">
        {songs.length > 0 ? (
          songs.map((song) => (
            <div key={song.id} className="song-card">
              <img 
                src={song.cover_path ? `http://localhost/storage/${song.cover_path}` : "https://via.placeholder.com/150"} 
                alt={song.title} className="card-image"
              />
              <div className="card-content">
                <h3>{song.title}</h3>
                <p>{song.artist}</p>
              </div>
              
              <div style={{display: 'flex', gap: '10px', marginTop: '10px', alignItems: 'center'}}>
                 <button 
                  onClick={() => dispatch(playSong({ song: song, songsList: songs }))} 
                  className="play-btn-card"
                  style={{ position: 'relative', bottom: 'auto', right: 'auto', opacity: 1 }} 
                >
                  ▶
                </button>

                <button onClick={() => handleDelete(song.id)} className="btn-control" style={{color: '#ff4d4d'}}>
                    <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No has subido música aún. ¡Usa el botón verde del menú!</p>
        )}
      </div>
    </div>
  );
}