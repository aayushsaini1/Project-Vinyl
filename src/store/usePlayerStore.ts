import { create } from 'zustand';

interface Song {
  id: string;
  title: string;
  artist: string;
  thumbnail: string;
}

interface PlayerState {
  isPlaying: boolean;
  currentSong: Song | null;
  volume: number;
  duration: number;
  currentTime: number;
  
  // Actions
  setIsPlaying: (playing: boolean) => void;
  setCurrentSong: (song: Song | null) => void;
  setVolume: (volume: number) => void;
  setDuration: (duration: number) => void;
  setCurrentTime: (time: number) => void;
  togglePlay: () => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
  isPlaying: false,
  currentSong: null,
  volume: 50,
  duration: 0,
  currentTime: 0,

  setIsPlaying: (playing) => set({ isPlaying: playing }),
  setCurrentSong: (song) => set({ currentSong: song, isPlaying: true }),
  setVolume: (volume) => set({ volume }),
  setDuration: (duration) => set({ duration }),
  setCurrentTime: (time) => set({ currentTime: time }),
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
}));
