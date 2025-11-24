"use client";
import { useDispatch } from 'react-redux';
import { playSong } from '../../store/playerSlice';
import { useEffect, useState } from 'react';
import api from '../../lib/api';
import { Heart } from 'lucide-react';

export default function FavoritesPage() {
  const dispatch = useDispatch();
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    // Pedimos SOLO las canciones favoritas
    api.get('/likes')
      .then(res => setSongs(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: '20px', paddingBottom: '100px' }}>
      
      {/* Encabezado Especial */}
      <div style={{ display: 'flex', alignItems: 'end', gap: '20px', marginBottom: '30px' }}>
        <div style={{ 
            width: '200px', height: '200px', 
            background: 'linear-gradient(135deg, #450af5, #8e8adb)', 
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 60px rgba(0,0,0,.5)' 
        }}>
            <Heart size={80} fill="white" color="white" />
        </div>
        <div>
          <p style={{fontSize: '14px', fontWeight: 'bold'}}>PLAYLIST</p>
          <h1 style={{fontSize: '60px', margin: '10px 0', fontWeight: '900'}}>Tus Me Gusta</h1>
          <p style={{color: '#b3b3b3'}}>Canciones que amas • {songs.length} canciones</p>
        </div>
      </div>

      {/* Lista de Canciones */}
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
              
              <button 
                onClick={() => dispatch(playSong({ song: song, songsList: songs }))} 
                className="play-btn-card"
                style={{ position: 'relative', bottom: 'auto', right: 'auto', opacity: 1 }} 
              >
                ▶
              </button>
            </div>
          ))
        ) : (
          <p>Aún no tienes canciones favoritas. ¡Ve al inicio y dales corazón! ❤️</p>
        )}
      </div>
    </div>
  );
}