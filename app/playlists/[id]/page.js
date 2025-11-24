"use client";
import { useState, useEffect, use } from 'react';
import api from '../../../lib/api';
import { useDispatch } from 'react-redux';
import { playSong } from '../../../store/playerSlice';
import { Play } from 'lucide-react'; // 👈 1. Importamos el icono Play para el botón grande

export default function PlaylistPage({ params }) {
  const { id } = use(params);
  
  const dispatch = useDispatch();
  const [playlist, setPlaylist] = useState(null);

  useEffect(() => {
    api.get('/playlists')
      .then(res => {
        const found = res.data.find(p => p.id == id);
        setPlaylist(found);
      })
      .catch(err => console.error(err));
  }, [id]);

  if (!playlist) return <div style={{padding: 40}}>Cargando lista...</div>;

  // Función para reproducir toda la lista desde la primera canción
  const playAll = () => {
    if (playlist.songs.length > 0) {
      dispatch(playSong({ 
        song: playlist.songs[0], 
        songsList: playlist.songs 
      }));
    }
  };

  return (
    <div style={{ padding: '20px', paddingBottom: '100px' }}>
      
      {/* Encabezado de la Playlist */}
      <div style={{ display: 'flex', alignItems: 'end', gap: '20px', marginBottom: '30px' }}>
        <div style={{ width: '200px', height: '200px', background: 'linear-gradient(135deg, #450af5, #c4efd9)', boxShadow: '0 4px 60px rgba(0,0,0,.5)' }}></div>
        <div>
          <p style={{fontSize: '14px', fontWeight: 'bold'}}>PLAYLIST</p>
          <h1 style={{fontSize: '60px', margin: '10px 0', fontWeight: '900'}}>{playlist.name}</h1>
          <p style={{color: '#b3b3b3'}}>Creada por ti • {playlist.songs.length} canciones</p>
          
          {/* 👇 2. AUMENTO: Botón Gigante Verde para reproducir la lista */}
          <button onClick={playAll} style={{
            marginTop: '20px', 
            width: '56px', height: '56px', borderRadius: '50%', 
            background: '#1DB954', border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 8px 8px rgba(0,0,0,.3)'
          }}>
            <Play fill="black" size={28} />
          </button>
        </div>
      </div>

      {/* Lista de Canciones */}
      <div className="songs-grid">
        {playlist.songs.length > 0 ? (
          playlist.songs.map((song) => (
            <div key={song.id} className="song-card">
              <img 
                src={song.cover_path ? `http://localhost/storage/${song.cover_path}` : "https://via.placeholder.com/150"} 
                alt={song.title} 
                className="card-image"
              />
              <div className="card-content">
                <h3>{song.title}</h3>
                <p>{song.artist}</p>
              </div>
              
              <button 
                 onClick={() => dispatch(playSong({ song: song, songsList: playlist.songs }))} 
                 className="play-btn-card"
              >
                ▶
              </button>
            </div>
          ))
        ) : (
          <p>Esta lista está vacía. ¡Ve al inicio y agrega música!</p>
        )}
      </div>
    </div>
  );
}