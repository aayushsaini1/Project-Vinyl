'use client';

import { Music, ListMusic, Mic2, Disc, LayoutGrid } from "lucide-react";

interface Playlist {
  id: string;
  title: string;
  itemCount: number;
}

const MOCK_PLAYLISTS: Playlist[] = [
  { id: '1', title: 'Late Night Jazz', itemCount: 42 },
  { id: '2', title: 'Project Vinyl Essentials', itemCount: 128 },
  { id: '3', title: 'Summer Vibes 2024', itemCount: 56 },
  { id: '4', title: 'Coding Focus', itemCount: 89 },
];

export function Sidebar() {
  return (
    <aside className="w-64 hidden md:flex flex-col border-r border-zinc-800/50 bg-black/50 backdrop-blur-xl h-screen sticky top-0 pt-20">
      <div className="px-6 py-4">
        <div className="space-y-1">
          <NavItem icon={<LayoutGrid size={18} />} label="Explore" active />
          <NavItem icon={<Mic2 size={18} />} label="Artists" />
          <NavItem icon={<Disc size={18} />} label="Albums" />
        </div>
      </div>

      <div className="px-6 py-4 flex-1 overflow-y-auto">
        <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 flex items-center gap-2">
          <ListMusic size={14} /> My Playlists
        </h3>
        <div className="space-y-1">
          {MOCK_PLAYLISTS.map((playlist) => (
            <button
              key={playlist.id}
              className="w-full text-left px-3 py-2 rounded-lg text-sm text-zinc-400 hover:text-white hover:bg-zinc-800/50 transition-all group flex items-center justify-between"
            >
              <span className="truncate">{playlist.title}</span>
              <span className="text-[10px] bg-zinc-800 text-zinc-500 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                {playlist.itemCount}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 border-t border-zinc-800/50">
        <div className="bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-xl p-4 border border-white/5">
          <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-tight mb-1">Now Spinning</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <p className="text-xs font-medium text-zinc-300">HQ Audio Engine</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <button className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
      active ? 'bg-white text-black font-semibold' : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
    }`}>
      {icon}
      <span className="text-sm">{label}</span>
    </button>
  );
}
