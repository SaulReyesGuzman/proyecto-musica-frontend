"use client";
import { useDispatch } from 'react-redux';
import { playSong } from '../store/playerSlice';
import { useEffect, useState } from 'react';
import api from '../lib/api';
import { PlusCircle, Trash2 } from 'lucide-react'; // 👈 Agregamos Trash2

export default function Home() {
  const dispatch = useDispatch();
  const [songs, setSongs] = useState([]);
  const [myUserId, setMyUserId] = useState(null); // 👈 Para saber quién soy

  // 1. Cargar canciones y mi ID
  useEffect(() => {
    // Cargar canciones
    api.get('/songs')
      .then(res => setSongs(res.data))
      .catch(err => console.error(err));

    // Cargar mi ID desde el localStorage
    const userStored = localStorage.getItem('user');
    if (userStored) {
      const user = JSON.parse(userStored);
      setMyUserId(user.id);
    }
  }, []);

  // 2. Función para agregar a playlist
  const addToPlaylist = async (songId) => {
    try {
      const res = await api.get('/playlists');
      const playlists = res.data;
      if (playlists.length === 0) {
        alert("¡Primero crea una playlist!"); return;
      }
      const opciones = playlists.map(p => `ID: ${p.id} - ${p.name}`).join('\n');
      const playlistId = prompt(`Escribe el ID de la lista:\n\n${opciones}`);
      if (playlistId) {
        await api.post(`/playlists/${playlistId}/add`, { song_id: songId });
        alert("¡Agregada!");
      }
    } catch (error) { alert("Error al agregar."); }
  };

  // 3. Función BORRAR CANCIÓN (NUEVA) 👇
  const handleDelete = async (id) => {
    if (!confirm("¿Estás seguro de borrar esta canción? No se puede deshacer.")) return;

    try {
      await api.delete(`/songs/${id}`);
      alert("Canción eliminada.");
      // Actualizamos la lista visualmente quitando la canción borrada
      setSongs(songs.filter(s => s.id !== id));
    } catch (error) {
      alert("No puedes borrar canciones que no son tuyas.");
    }
  };

  return (
    <div style={{ padding: '20px', paddingBottom: '100px' }}>
      <h1>🎵 Descubrimiento Semanal</h1>
      
      <div className="songs-grid">
        {songs.map((song) => (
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
                style={{ position: 'relative', bottom: 'auto', right: 'auto', opacity: 1, boxShadow: 'none' }} 
              >
                ▶
              </button>
              
              <button onClick={() => addToPlaylist(song.id)} className="btn-control" title="Agregar a Playlist">
                <PlusCircle size={24} />
              </button>

              {/* 👇 BOTÓN BORRAR: SOLO APARECE SI LA CANCIÓN ES MÍA 👇 */}
              {myUserId === song.user_id && (
                <button onClick={() => handleDelete(song.id)} className="btn-control" style={{color: '#ff4d4d'}} title="Borrar Canción">
                    <Trash2 size={20} />
                </button>
              )}

            </div>

          </div>
        ))}
      </div>
    </div>
  );
}