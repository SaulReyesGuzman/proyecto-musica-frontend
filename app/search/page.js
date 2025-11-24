"use client";
import { useState, useEffect } from 'react';
import { Search, PlusCircle } from 'lucide-react'; // Agregamos PlusCircle
import api from '../../lib/api';
import { useDispatch } from 'react-redux';
import { playSong } from '../../store/playerSlice';

export default function SearchPage() {
  const dispatch = useDispatch();
  const [query, setQuery] = useState('');
  const [songs, setSongs] = useState([]);
  const [filteredSongs, setFilteredSongs] = useState([]);

  // 1. Cargar todas las canciones al entrar
  useEffect(() => {
    api.get('/songs')
      .then(res => {
        setSongs(res.data);
        setFilteredSongs(res.data);
      })
      .catch(err => console.error(err));
  }, []);

  // 2. Filtrar búsqueda
  useEffect(() => {
    const results = songs.filter(song => 
      song.title.toLowerCase().includes(query.toLowerCase()) ||
      song.artist.toLowerCase().includes(query.toLowerCase()) ||
      song.genre?.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredSongs(results);
  }, [query, songs]);

  // 3. Función para agregar a Playlist (Igual que en Home)
  const addToPlaylist = async (songId) => {
    try {
      const res = await api.get('/playlists');
      const playlists = res.data;
      
      if (playlists.length === 0) {
        alert("¡Primero crea una playlist en el menú!");
        return;
      }

      const opciones = playlists.map(p => `ID: ${p.id} - ${p.name}`).join('\n');
      const playlistId = prompt(`Escribe el ID de la lista:\n\n${opciones}`);
      
      if (playlistId) {
        await api.post(`/playlists/${playlistId}/add`, { song_id: songId });
        alert("¡Canción agregada!");
      }
    } catch (error) {
      alert("Error al agregar.");
    }
  };

  return (
    <div style={{ padding: '20px', paddingBottom: '100px' }}>
      
      {/* Barra de Búsqueda */}
      <div className="search-container">
        <Search className="search-icon" size={20} />
        <input 
          type="text" 
          placeholder="¿Qué quieres escuchar?" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-input"
        />
      </div>

      <h2>Resultados</h2>

      <div className="songs-grid">
        {filteredSongs.length > 0 ? (
          filteredSongs.map((song) => (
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
              
              <div style={{display: 'flex', gap: '10px', marginTop: '10px'}}>
                <button 
                  onClick={() => dispatch(playSong({ song: song, songsList: filteredSongs }))} 
                  className="play-btn-card"
                >
                  ▶
                </button>

                {/* 👇 AUMENTO: Botón para agregar a lista */}
                <button onClick={() => addToPlaylist(song.id)} className="btn-control" title="Agregar a Playlist">
                  <PlusCircle size={24} />
                </button>
              </div>

            </div>
          ))
        ) : (
          <p style={{ color: '#b3b3b3' }}>No encontramos canciones.</p>
        )}
      </div>
    </div>
  );
}