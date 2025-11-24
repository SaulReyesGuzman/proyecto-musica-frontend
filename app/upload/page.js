"use client";
import { useState } from 'react';
import api from '../../lib/api';
import { useRouter } from 'next/navigation';

export default function UploadSong() {
  const router = useRouter();
  const [form, setForm] = useState({ title: '', album: '', genre: '' });
  const [file, setFile] = useState(null);       // Para el MP3
  const [cover, setCover] = useState(null);     // Para la Portada
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // 1. Crear un "paquete" de datos (FormData) para enviar archivos
    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('album', form.album);
    formData.append('genre', form.genre);
    formData.append('file', file); // El archivo MP3 real
    if (cover) formData.append('cover', cover); // La imagen

    try {
      // 2. Enviamos el paquete a Laravel
      // Nota: No necesitamos poner headers manuales, Axios lo hace solo con FormData
      await api.post('/songs', formData);
      
      alert('¡Canción subida con éxito! 🎵');
      router.push('/'); // Volver al inicio

    } catch (error) {
      console.error(error);
      alert('Error al subir. Asegúrate de poner un MP3 válido.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '40px', maxWidth: '500px', margin: '0 auto' }}>
      <h1>Subir Nueva Canción 💿</h1>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* Título */}
        <input 
          type="text" placeholder="Título de la canción" required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          style={{ padding: '10px', color: 'black' }}
        />

        {/* Álbum y Género */}
        <input 
          type="text" placeholder="Álbum (Opcional)"
          onChange={(e) => setForm({ ...form, album: e.target.value })}
          style={{ padding: '10px', color: 'black' }}
        />
        <select 
          onChange={(e) => setForm({ ...form, genre: e.target.value })}
          style={{ padding: '10px', color: 'black' }}
        >
          <option value="">Selecciona un Género</option>
          <option value="Rock">Rock</option>
          <option value="Pop">Pop</option>
          <option value="Latino">Latino</option>
          <option value="Electronic">Electrónica</option>
        </select>

        {/* Archivo MP3 */}
        <div style={{ border: '1px dashed grey', padding: '20px' }}>
          <label>Archivo MP3 (Obligatorio):</label>
          <input 
            type="file" accept=".mp3,audio/*" required
            onChange={(e) => setFile(e.target.files[0])}
            style={{ marginTop: '10px' }}
          />
        </div>

        {/* Imagen de Portada */}
        <div style={{ border: '1px dashed grey', padding: '20px' }}>
          <label>Portada (Opcional):</label>
          <input 
            type="file" accept="image/*"
            onChange={(e) => setCover(e.target.files[0])}
            style={{ marginTop: '10px' }}
          />
        </div>

        <button 
          type="submit" disabled={loading}
          style={{ padding: '15px', background: '#1DB954', border: 'none', color: 'white', fontWeight: 'bold', cursor: 'pointer' }}
        >
          {loading ? 'Subiendo...' : 'Publicar Canción'}
        </button>

      </form>
    </div>
  );
}