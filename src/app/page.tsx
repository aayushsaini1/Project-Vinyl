'use client';

import { useSession, signIn, signOut } from "next-auth/react";
import { useState } from "react";
import { Search, Play, Pause, SkipBack, SkipForward, LogOut, Music } from "lucide-react";
import { usePlayerStore } from "@/store/usePlayerStore";

import { Sidebar } from "@/components/layout/Sidebar";

export default function Home() {
  const { data: session, status } = useSession();
  const { isPlaying, currentSong, togglePlay, setCurrentSong } = usePlayerStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`);
      const data = await res.json();
      setResults(data.items || []);
    } catch (error) {
      console.error("Search failed:", error);
    } finally {
      setIsSearching(false);
    }
  };

  if (status === "loading") return <div className="h-screen flex items-center justify-center bg-black text-white">Loading...</div>;

  if (!session) {
    return (
      <main className="h-screen flex flex-col items-center justify-center bg-[#0a0a0a] text-white">
        <div className="w-24 h-24 mb-8 bg-zinc-800 rounded-full flex items-center justify-center animate-pulse">
          <Music className="w-12 h-12 text-zinc-500" />
        </div>
        <h1 className="text-4xl font-outfit font-bold mb-4 tracking-tight">Project Vinyl</h1>
        <p className="text-zinc-400 mb-8 max-w-md text-center px-6">
          Connect your YouTube Music account to experience a premium, custom-built music interface.
        </p>
        <button
          onClick={() => signIn("google")}
          className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-zinc-200 transition-all active:scale-95 flex items-center gap-2"
        >
          Connect YouTube Music
        </button>
      </main>
    );
  }

  return (
    <div className="flex bg-black min-h-screen text-white">
      <Sidebar />
      
      <main className="flex-1 flex flex-col pb-32">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-md border-b border-zinc-800/50 px-6 py-4 flex items-center justify-between md:left-64">
          <h1 className="text-xl font-outfit font-bold tracking-tighter md:hidden">VINYL</h1>
          <div className="hidden md:block">
            <h2 className="text-sm font-medium text-zinc-400">Welcome back, <span className="text-white">{session.user?.name}</span></h2>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => signOut()} className="p-2 hover:bg-zinc-800 rounded-full transition-colors">
              <LogOut className="w-5 h-5 text-zinc-500" />
            </button>
          </div>
        </header>

        {/* Content Container */}
        <div className="flex-1 mt-24 px-6 max-w-5xl mx-auto w-full">
          {/* Search Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-outfit font-bold mb-6 tracking-tight">Search</h2>
            <form onSubmit={handleSearch} className="relative group">
              <input
                type="text"
                placeholder="Find your favorite tracks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-900/40 border border-zinc-800/50 rounded-2xl py-5 pl-14 pr-6 focus:outline-none focus:ring-2 focus:ring-white/5 focus:bg-zinc-900/60 transition-all font-outfit text-lg"
              />
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-zinc-600 group-focus-within:text-white transition-colors" />
              <button
                type="submit"
                disabled={isSearching}
                className="absolute right-4 top-1/2 -translate-y-1/2 px-5 py-2 bg-white text-black font-bold rounded-xl text-sm hover:bg-zinc-200 disabled:opacity-50 transition-all active:scale-95"
              >
                {isSearching ? "..." : "Go"}
              </button>
            </form>
          </div>

          {/* Results Grid/List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {results.map((video: any) => (
              <div
                key={video.id.videoId}
                onClick={() => setCurrentSong({
                  id: video.id.videoId,
                  title: video.snippet.title,
                  artist: video.snippet.channelTitle,
                  thumbnail: video.snippet.thumbnails.high.url
                })}
                className="group flex items-center gap-5 p-4 rounded-2xl hover:bg-zinc-900/40 transition-all cursor-pointer border border-transparent hover:border-zinc-800/30"
              >
                <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-zinc-800 flex-shrink-0 shadow-lg">
                  <img src={video.snippet.thumbnails.high.url} alt={video.snippet.title} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center transform translate-y-2 group-hover:translate-y-0 transition-transform">
                      <Play className="w-5 h-5 fill-black text-black ml-0.5" />
                    </div>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-outfit font-semibold text-lg truncate mb-1" dangerouslySetInnerHTML={{ __html: video.snippet.title }}></h3>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-zinc-400 truncate opacity-80 group-hover:opacity-100 transition-opacity">{video.snippet.channelTitle}</span>
                  </div>
                </div>
              </div>
            ))}
            {results.length === 0 && !isSearching && searchQuery && (
              <div className="text-center py-20 border border-dashed border-zinc-800 rounded-3xl">
                <Music className="w-10 h-10 text-zinc-700 mx-auto mb-4" />
                <p className="text-zinc-500 font-outfit">No audio tracks found for your query.</p>
              </div>
            )}
          </div>
        </div>

        {/* Floating Player */}
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[95%] max-w-4xl z-50 md:left-[calc(50%+128px)] -translate-x-1/2">
          <div className="bg-zinc-900/80 backdrop-blur-2xl border border-white/10 rounded-3xl p-5 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] flex items-center gap-6">
            {currentSong ? (
              <>
                <div className="w-16 h-16 rounded-xl bg-zinc-800 overflow-hidden flex-shrink-0 border border-white/10 shadow-lg relative group">
                   <div className="absolute inset-0 bg-white/5 animate-pulse group-hover:hidden" />
                  <img src={currentSong.thumbnail} alt={currentSong.title} className="w-full h-full object-cover relative z-10" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-outfit font-bold text-base truncate leading-tight mb-1" dangerouslySetInnerHTML={{ __html: currentSong.title }}></h4>
                  <p className="text-xs font-medium text-zinc-400 truncate uppercase tracking-wider">{currentSong.artist}</p>
                </div>
                <div className="flex items-center gap-6 pr-4">
                  <button className="text-zinc-500 hover:text-white transition-colors">
                    <SkipBack className="w-6 h-6 fill-current" />
                  </button>
                  <button
                    onClick={togglePlay}
                    className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 shadow-xl transition-all active:scale-95"
                  >
                    {isPlaying ? <Pause className="w-7 h-7 fill-current" /> : <Play className="w-7 h-7 fill-current translate-x-1" />}
                  </button>
                  <button className="text-zinc-500 hover:text-white transition-colors">
                    <SkipForward className="w-6 h-6 fill-current" />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex-1 text-center py-4">
                <p className="text-zinc-500 text-sm font-outfit tracking-wide italic">"Music expresses that which cannot be said and on which it is impossible to be silent." — Victor Hugo</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
