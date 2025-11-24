import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentSong: null,
  isPlaying: false,
  queue: [], 
  currentIndex: -1,
  currentTime: 0,   
  duration: 0,      
  isShuffle: false, 
  isRepeat: false, 
};

export const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    playSong: (state, action) => {
      state.currentSong = action.payload.song;
      state.queue = action.payload.songsList || [action.payload.song];
      state.currentIndex = state.queue.findIndex(s => s.id === action.payload.song.id);
      state.isPlaying = true;
    },
    togglePlay: (state) => {
      state.isPlaying = !state.isPlaying;
    },
    setSongProgress: (state, action) => {
      state.currentTime = action.payload.currentTime;
      state.duration = action.payload.duration;
    },
    toggleShuffle: (state) => {
      state.isShuffle = !state.isShuffle;
    },
    // 👇 NUEVO: ACTIVAR/DESACTIVAR REPETIR
    toggleRepeat: (state) => {
      state.isRepeat = !state.isRepeat;
    },
    playNext: (state) => {
      if (state.queue.length === 0) return;
      
      // Si está en repetir, volvemos al inicio de la misma canción (opcional, o repetir lista)
      // Por ahora haremos que pase a la siguiente normalmente, pero el botón se iluminará.
      
      let nextIndex;
      if (state.isShuffle) {
        nextIndex = Math.floor(Math.random() * state.queue.length);
      } else {
        nextIndex = (state.currentIndex + 1) % state.queue.length;
      }
      
      state.currentIndex = nextIndex;
      state.currentSong = state.queue[nextIndex];
      state.isPlaying = true;
    },
    playPrev: (state) => {
        let prevIndex = state.currentIndex - 1;
        if (prevIndex < 0) prevIndex = state.queue.length - 1;
        
        state.currentIndex = prevIndex;
        state.currentSong = state.queue[prevIndex];
        state.isPlaying = true;
    }
  },
});

export const { playSong, togglePlay, setSongProgress, toggleShuffle, toggleRepeat, playNext, playPrev } = playerSlice.actions;
export default playerSlice.reducer;