"use client";
import { ChevronDown, Heart, Play, Pause, SkipBack, SkipForward, Shuffle, Repeat } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { togglePlay, toggleShuffle, toggleRepeat, playNext, playPrev } from '../store/playerSlice';
import { useState, useEffect } from 'react';
import api from '../lib/api';

const formatTime = (seconds) => {
  if (!seconds || isNaN(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
};

export default function FullScreenPlayer({ onClose }) {
  const { currentSong, isPlaying, currentTime, duration, isShuffle, isRepeat } = useSelector((state) => state.player);
  const dispatch = useDispatch();
  const [isLiked, setIsLiked] = useState(false);
  
  // --- LÓGICA NUEVA ---
  const [sliderValue, setSliderValue] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  // 1. Sincronizar SOLO si NO estás tocando la barra
  useEffect(() => {
    if (!isDragging) {
      setSliderValue(currentTime);
    }
  }, [currentTime, isDragging]);

  useEffect(() => {
    if (currentSong) {
      api.get(`/songs/${currentSong.id}/liked`)
         .then(res => setIsLiked(res.data.liked))
         .catch(err => console.error(err));
    }
  }, [currentSong]);

  const handleLike = async () => {
    if (!currentSong) return;
    const res = await api.post('/likes/toggle', { song_id: currentSong.id });
    setIsLiked(res.data.liked);
  };

  // --- FUNCIONES DE ARRASTRE BLINDADAS ---

  // A. Al tocar: Bloqueamos actualizaciones
  const handleDragStart = () => {
    setIsDragging(true);
  };

  // B. Al mover: Solo actualizamos el número visualmente
  const handleDragMove = (e) => {
    setSliderValue(parseFloat(e.target.value));
  };

  // C. Al soltar: Enviamos la orden y esperamos
  const handleDragEnd = (e) => {
    const newTime = parseFloat(e.target.value); // Leemos el valor donde soltaste
    
    // 1. Forzamos al audio a saltar
    const audio = document.querySelector('audio');
    if (audio) {
        audio.currentTime = newTime;
    }
    
    // 2. TRUCO: Mantenemos el bloqueo 1.5 segundos para evitar el rebote
    setTimeout(() => {
        setIsDragging(false);
    }, 1500);
  };

  if (!currentSong) return null;

  const progressPercent = duration ? (sliderValue / duration) * 100 : 0;

  return (
    <div className="fullscreen-player">
      <div className="fs-header">
        <button onClick={onClose} className="fs-close-btn">
            <ChevronDown size={32} />
        </button>
      </div>

      <div className="fs-content">
        <div className="fs-left">
          <img 
            src={currentSong.cover_path ? `http://localhost/storage/${currentSong.cover_path}` : "https://via.placeholder.com/400"} 
            className="fs-cover" 
            alt="Album Art"
          />
        </div>

        <div className="fs-right">
          <div style={{display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center'}}>
            <div>
                <h2 className="fs-title">{currentSong.title}</h2>
                <p className="fs-artist">{currentSong.artist}</p>
            </div>
            <button onClick={handleLike} className="fs-icon-btn" style={{background: 'transparent'}}>
               <Heart size={32} fill={isLiked ? "#1DB954" : "none"} color={isLiked ? "#1DB954" : "white"} />
            </button>
          </div>

          {/* --- BARRA CON NUEVOS EVENTOS --- */}
          <div className="fs-progress-container">
            <input 
              type="range" 
              min="0" 
              max={duration || 0} 
              step="0.1"
              
              value={sliderValue}
              
              // USAMOS ESTOS 3 EVENTOS EXACTOS:
              onPointerDown={handleDragStart} // 1. Tocar
              onChange={handleDragMove}       // 2. Mover
              onPointerUp={handleDragEnd}     // 3. Soltar
              
              className="progress-slider"
              style={{background: `linear-gradient(to right, #1DB954 ${progressPercent}%, #404040 ${progressPercent}%)`}}
            />
            
            <div className="fs-time-row">
              <span>{formatTime(sliderValue)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <div className="fs-controls-row">
            <button className="fs-icon-btn" onClick={() => dispatch(toggleShuffle())} title="Aleatorio">
               <Shuffle size={24} color={isShuffle ? '#1DB954' : 'white'} />
            </button>
            
            <button className="fs-icon-btn" onClick={() => dispatch(playPrev())}>
               <SkipBack size={40} fill="white" />
            </button>
            
            <button className="fs-play-circle" onClick={() => dispatch(togglePlay())}>
              {isPlaying ? <Pause size={32} fill="black" /> : <Play size={32} fill="black" ml={4} />}
            </button>
            
            <button className="fs-icon-btn" onClick={() => dispatch(playNext())}>
               <SkipForward size={40} fill="white" />
            </button>
            
            <button className="fs-icon-btn" onClick={() => dispatch(toggleRepeat())} title="Repetir">
               <Repeat size={24} color={isRepeat ? '#1DB954' : 'white'} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}