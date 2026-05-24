import { useState } from 'react';
import { CosmeticItem } from '../types';
import { Search, Flame, ThumbsDown, Eye, Calendar, Award, Sparkles } from 'lucide-react';

interface CosmeticsGridProps {
  items: CosmeticItem[];
}

export default function CosmeticsGrid({ items: initialItems }: CosmeticsGridProps) {
  const [items, setItems] = useState<CosmeticItem[]>(initialItems);
  const [search, setSearch] = useState('');
  const [selectedRarity, setSelectedRarity] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  const handleVote = (id: string, type: 'hype' | 'meh') => {
    setItems(prev =>
      prev.map(item => {
        if (item.id === id) {
          const newVotes = { ...item.votes };
          newVotes[type] += 1;
          const totalVotes = newVotes.hype + newVotes.meh;
          const hypeCount = Math.round((newVotes.hype / totalVotes) * 100);
          return {
            ...item,
            votes: newVotes,
            hypeCount
          };
        }
        return item;
      })
    );
  };

  const getRarityGlow = (rarity: string) => {
    switch (rarity) {
      case 'legendary':
        return 'border-amber-500 shadow-amber-500/20 from-amber-950/20 via-zinc-900 to-zinc-900';
      case 'epic':
        return 'border-purple-600 shadow-purple-600/20 from-purple-950/20 via-zinc-900 to-zinc-900';
      case 'rare':
        return 'border-cyan-500 shadow-cyan-500/20 from-cyan-950/20 via-zinc-900 to-zinc-900';
      case 'uncommon':
        return 'border-emerald-500 shadow-emerald-500/20 from-emerald-950/20 via-zinc-900 to-zinc-900';
      case 'icon':
        return 'border-teal-400 shadow-teal-400/25 from-teal-950/20 via-zinc-900 to-zinc-900';
      case 'marvel':
        return 'border-red-600 shadow-red-600/20 from-red-950/20 via-zinc-900 to-zinc-900';
      case 'starwars':
        return 'border-indigo-600 shadow-indigo-600/20 from-indigo-950/20 via-zinc-900 to-zinc-900';
      default:
        return 'border-zinc-700 shadow-zinc-700/10 from-zinc-800/10 via-zinc-900 to-zinc-900';
    }
  };

  const getRarityBadge = (rarity: string) => {
    const base = "text-[9px] font-mono uppercase tracking-wider py-0.5 px-2 rounded-full font-bold shadow-sm";
    switch (rarity) {
      case 'legendary':
        return `${base} bg-amber-500/20 text-amber-400 border border-amber-500/30`;
      case 'epic':
        return `${base} bg-purple-500/20 text-purple-400 border border-purple-500/30`;
      case 'rare':
        return `${base} bg-cyan-500/20 text-cyan-400 border border-cyan-500/30`;
      case 'uncommon':
        return `${base} bg-emerald-500/20 text-emerald-400 border border-emerald-500/30`;
      case 'icon':
        return `${base} bg-teal-500/20 text-teal-400 border border-teal-500/30`;
      case 'marvel':
        return `${base} bg-red-500/20 text-red-400 border border-red-500/30`;
      case 'starwars':
        return `${base} bg-indigo-500/20 text-indigo-400 border border-indigo-500/30`;
      default:
        return `${base} bg-zinc-700/20 text-zinc-400 border border-zinc-700/30`;
    }
  };

  const getStatusBadge = (status: string) => {
    const base = "text-[9px] font-mono tracking-wider py-0.5 px-2 rounded mr-1";
    switch (status) {
      case 'filtrado':
        return `${base} bg-amber-500/10 text-amber-500 border border-amber-500/20`;
      case 'confirmado':
        return `${base} bg-emerald-500/10 text-emerald-400 border border-emerald-500/20`;
      case 'encriptado':
        return `${base} bg-purple-500/20 text-purple-300 border border-purple-500/30 animate-pulse`;
      default:
        return `${base} bg-zinc-800 text-zinc-400`;
    }
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || 
                          item.description.toLowerCase().includes(search.toLowerCase());
    const matchesRarity = selectedRarity === 'all' || item.rarity === selectedRarity;
    const matchesType = selectedType === 'all' || item.type === selectedType;
    return matchesSearch && matchesRarity && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar skins, mochilas, picos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-zinc-900/60 border border-zinc-800 rounded-xl py-2 pl-10 pr-4 text-sm text-zinc-200 focus:outline-none focus:border-purple-500/60 transition-colors"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Rarity */}
          <select
            value={selectedRarity}
            onChange={(e) => setSelectedRarity(e.target.value)}
            className="bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 px-3 py-2 rounded-xl focus:outline-none focus:border-purple-500/60 transition-colors cursor-pointer"
          >
            <option value="all">Todas las Rarezas</option>
            <option value="legendary">Legendaria</option>
            <option value="epic">Épica</option>
            <option value="rare">Rara</option>
            <option value="uncommon">Poco Común</option>
            <option value="icon">Serie de Ídolos</option>
            <option value="marvel">Marvel</option>
            <option value="starwars">Star Wars</option>
          </select>

          {/* Type */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 px-3 py-2 rounded-xl focus:outline-none focus:border-purple-500/60 transition-colors cursor-pointer"
          >
            <option value="all">Todos los Tipos</option>
            <option value="skin">Skin (Traje)</option>
            <option value="pickaxe">Pico (Herramienta de recolección)</option>
            <option value="glider">Ala Delta</option>
          </select>
        </div>
      </div>

      {/* Grid Display */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-16 bg-zinc-900/10 border border-zinc-800 rounded-2xl border-dashed">
          <Award className="w-10 h-10 text-zinc-600 mx-auto mb-2" />
          <p className="text-sm text-zinc-400 font-sans">No se encontraron cosméticos con ese filtro.</p>
          <p className="text-xs text-zinc-600 mt-1">Intenta expandiendo tu búsqueda o seleccionando "Todo".</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => {
            const totalVotesSum = item.votes.hype + item.votes.meh;
            return (
              <div
                key={item.id}
                className={`bg-gradient-to-b border rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 shadow-md group ${getRarityGlow(item.rarity)}`}
              >
                {/* Visual Area */}
                <div className="relative aspect-square overflow-hidden bg-zinc-950">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-90" />

                  {/* Absolute badglets */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                    {getStatusBadge(item.status)}
                    <span className="text-[9px] font-mono text-zinc-400 bg-zinc-950/80 uppercase tracking-widest px-2 py-0.5 rounded border border-zinc-800/85">
                      {item.type}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3">
                    {getRarityBadge(item.rarity)}
                  </div>

                  {/* Estimated Date banner */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center gap-1.5 text-[10px] text-zinc-300 font-mono bg-zinc-900/90 border border-zinc-800/80 px-2.5 py-1.5 rounded-lg shadow-sm">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="truncate">{item.estimatedDate}</span>
                  </div>
                </div>

                {/* Info Text Area */}
                <div className="p-5 space-y-3">
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-purple-400 transition-colors uppercase tracking-tight">
                      {item.name}
                    </h3>
                    <p className="text-xs text-zinc-400 line-clamp-2 mt-1 min-h-[32px] font-sans leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Hype Vote Bar */}
                  <div className="bg-zinc-950/60 p-3.5 rounded-xl border border-zinc-800/80 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-zinc-400 flex items-center gap-1">
                        <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500/20" /> HYPE RATIO:
                      </span>
                      <span className="font-bold text-purple-400">{item.hypeCount}% Hype</span>
                    </div>

                    {/* Simple Progress Bar */}
                    <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-purple-500 to-cyan-400 h-full transition-all duration-300"
                        style={{ width: `${item.hypeCount}%` }}
                      />
                    </div>

                    {/* Action buttons for vote */}
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => handleVote(item.id, 'hype')}
                        className="flex-1 cursor-pointer bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 text-purple-300 text-[10px] font-mono font-bold py-1.5 rounded-md text-center transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Flame className="w-3 h-3 text-purple-400" /> + Hype ({item.votes.hype})
                      </button>

                      <button
                        onClick={() => handleVote(item.id, 'meh')}
                        className="flex-shrink-0 cursor-pointer bg-zinc-800 hover:bg-zinc-700/60 border border-zinc-700 text-zinc-400 text-[10px] font-mono p-1.5 rounded-md text-center transition-colors hover:text-zinc-300"
                        title="Meh"
                      >
                        <ThumbsDown className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
