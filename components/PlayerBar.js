"use client";
import { Play, Pause, SkipBack, SkipForward, Volume2, Heart, Shuffle, ChevronDown, Repeat } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { togglePlay, setSongProgress, toggleShuffle, toggleRepeat, playNext, playPrev } from '../store/playerSlice';
import { useRef, useEffect, useState } from 'react';
import api from '../lib/api';
import FullScreenPlayer from './FullScreenPlayer';
import { usePathname } from 'next/navigation'; // 👈 1. IMPORTANTE

export default function PlayerBar() {
  const pathname = usePathname(); // 👈 2. LEER RUTA
  
  const { currentSong, isPlaying, isShuffle, isRepeat } = useSelector((state) => state.player);
  const dispatch = useDispatch();
  const audioRef = useRef(null);
  
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [volume, setVolume] = useState(0.5); 

  // 👇 3. SI ESTAMOS EN LOGIN/REGISTER, NO MOSTRAMOS NADA
  if (pathname === '/login' || pathname === '/register') {
    return null;
  }

  useEffect(() => {
    if (currentSong && audioRef.current) {
      if (isPlaying) audioRef.current.play().catch(e => console.log("Esperando interacción"));
      else audioRef.current.pause();
    }
  }, [currentSong, isPlaying]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    if (currentSong) {
      setIsLiked(false);
      api.get(`/songs/${currentSong.id}/liked`)
         .then(res => setIsLiked(res.data.liked))
         .catch(err => console.error(err));
    }
  }, [currentSong]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      dispatch(setSongProgress({
        currentTime: audioRef.current.currentTime,
        duration: audioRef.current.duration || 0
      }));
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      dispatch(setSongProgress({
        currentTime: audioRef.current.currentTime,
        duration: audioRef.current.duration
      }));
    }
  };

  const handleEnded = () => {
    if (isRepeat && audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
    } else {
        dispatch(playNext());
    }
  };

  const handleLike = async () => {
    if (!currentSong) return;
    const res = await api.post('/likes/toggle', { song_id: currentSong.id });
    setIsLiked(res.data.liked);
  };

  const handleVolumeChange = (e) => setVolume(parseFloat(e.target.value));

  if (!currentSong) return null;

  return (
    <>
      {isFullScreen && <FullScreenPlayer onClose={() => setIsFullScreen(false)} />}

      <div className="player-bar" onClick={() => setIsFullScreen(true)}>
        
        <audio 
          ref={audioRef} 
          src={`http://localhost/storage/${currentSong.file_path}`}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={handleEnded}
        />

        <div className="song-info">
          <img 
            src={currentSong.cover_path ? `http://localhost/storage/${currentSong.cover_path}` : "https://via.placeholder.com/50"} 
            className="song-cover" alt="cover"
          />
          <div>
            <h4 className="song-title">{currentSong.title}</h4>
            <p className="song-artist">{currentSong.artist}</p>
          </div>
          
          <button 
            onClick={(e) => { e.stopPropagation(); handleLike(); }} 
            style={{background: 'transparent', border: 'none', cursor: 'pointer', marginLeft: '15px', display: 'flex', alignItems: 'center'}}
          >
             <Heart size={20} fill={isLiked ? "#1DB954" : "none"} color={isLiked ? "#1DB954" : "white"} />
          </button>
        </div>

        <div className="player-controls">
          <button className="btn-control" onClick={(e) => { e.stopPropagation(); dispatch(toggleShuffle()); }} style={{ color: isShuffle ? '#1DB954' : '#b3b3b3' }}>
             <Shuffle size={20} />
          </button>

          <button className="btn-control" onClick={(e) => { e.stopPropagation(); dispatch(playPrev()); }}><SkipBack size={20} /></button>
          
          <button className="btn-play" onClick={(e) => { e.stopPropagation(); dispatch(togglePlay()); }}>
            {isPlaying ? <Pause size={24} fill="black" /> : <Play size={24} fill="black" />}
          </button>
          
          <button className="btn-control" onClick={(e) => { e.stopPropagation(); dispatch(playNext()); }}><SkipForward size={20} /></button>

          <button className="btn-control" onClick={(e) => { e.stopPropagation(); dispatch(toggleRepeat()); }} style={{ color: isRepeat ? '#1DB954' : '#b3b3b3' }}>
             <Repeat size={20} />
          </button>
        </div>

        <div className="volume-control" onClick={(e) => e.stopPropagation()}>
          <Volume2 size={20} color={volume === 0 ? '#b3b3b3' : 'white'} />
          <input 
            type="range" min="0" max="1" step="0.01" 
            value={volume} onChange={handleVolumeChange} 
            className="volume-slider" style={{cursor: 'pointer'}}
          />
        </div>
      </div>
    </>
  );
}