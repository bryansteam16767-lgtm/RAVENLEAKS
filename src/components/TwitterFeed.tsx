import { useState, useEffect } from 'react';
import { Tweet } from '../types';
import { Twitter, Heart, Repeat, MessageCircle, Share2, ExternalLink, ShieldCheck, Sparkles, Filter } from 'lucide-react';

interface TwitterFeedProps {
  tweets: Tweet[];
  filterHandle?: string; // If set, only show tweets from this handle
  showOfficialWidgets: boolean;
  onRefresh: () => void;
  isRefreshing: boolean;
}

export default function TwitterFeed({
  tweets,
  filterHandle,
  showOfficialWidgets,
  onRefresh,
  isRefreshing
}: TwitterFeedProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [localReacts, setLocalReacts] = useState<Record<string, { likes: number, liked: boolean }>>({});

  // Filter tweets
  const filteredTweets = tweets.filter(t => {
    // Filter handle
    if (filterHandle && t.authorHandle.toLowerCase() !== filterHandle.toLowerCase()) {
      return false;
    }
    // Filter category
    if (selectedCategory !== 'all' && t.category !== selectedCategory) {
      return false;
    }
    return true;
  });

  const handleLike = (id: string, initialLikes: number) => {
    setLocalReacts(prev => {
      const state = prev[id] || { likes: initialLikes, liked: false };
      return {
        ...prev,
        [id]: {
          likes: state.liked ? state.likes - 1 : state.likes + 1,
          liked: !state.liked
        }
      };
    });
  };

  // Dynamically load Twitter widgets script if official embeds are enabled
  useEffect(() => {
    if (showOfficialWidgets) {
      const loadWidgets = () => {
        // @ts-ignore
        if (window.twttr && window.twttr.widgets) {
          // @ts-ignore
          window.twttr.widgets.load();
        } else {
          // Check if already added
          let script = document.querySelector('script[src="https://platform.twitter.com/widgets.js"]');
          if (!script) {
            script = document.createElement('script');
            script.setAttribute('src', 'https://platform.twitter.com/widgets.js');
            script.setAttribute('async', 'true');
            script.setAttribute('charset', 'utf-8');
            document.body.appendChild(script);
          }
          
          // Poll until script loads
          const checkInterval = setInterval(() => {
            // @ts-ignore
            if (window.twttr && window.twttr.widgets) {
              // @ts-ignore
              window.twttr.widgets.load();
              clearInterval(checkInterval);
            }
          }, 100);
          setTimeout(() => clearInterval(checkInterval), 5000); // safety timeout
        }
      };

      // Delay slightly to allow the DOM node to mount
      const timer = setTimeout(loadWidgets, 150);
      return () => clearTimeout(timer);
    }
  }, [showOfficialWidgets, filterHandle, tweets]);

  const categories = [
    { value: 'all', label: 'Todo' },
    { value: 'skins', label: 'Skins/Cosméticos' },
    { value: 'map', label: 'Cambios de Mapa' },
    { value: 'weapon', label: 'Armas/Guns' },
    { value: 'event', label: 'Eventos' },
    { value: 'collab', label: 'Colaboraciones' }
  ];

  if (showOfficialWidgets) {
    // Official Twitter embeds mode
    // We render standard interactive HTML timelines using Twitter's official widget tags.
    const getWidgetUrl = (handle: string) => {
      if (handle.toLowerCase() === 'hypex') return 'https://twitter.com/HYPEX';
      if (handle.toLowerCase() === 'jorge_most') return 'https://twitter.com/Jorge_Most';
      return 'https://twitter.com/Bryanviera16767';
    };

    const targetUser = filterHandle || 'HYPEX';

    return (
      <div className="flex flex-col gap-4 animate-fadeIn" key={targetUser}>
        <div className="bg-zinc-950 p-4 border border-zinc-850 rounded-xl flex items-center justify-between text-xs text-zinc-400">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Mostrando widgets oficiales directores de X/Twitter para @{targetUser}
          </span>
          <span className="text-zinc-500 text-[10px] font-mono">X.COM INTERACTIVE TIMELINE</span>
        </div>

        <div className="bg-zinc-900/60 border border-zinc-800 p-6 rounded-2xl min-h-[450px] flex flex-col items-center justify-start overflow-y-auto max-h-[750px]">
          <a 
            className="twitter-timeline" 
            data-theme="dark" 
            data-chrome="transparent nofooter noheader noborders"
            data-height="700"
            href={getWidgetUrl(targetUser)}
          >
            Cargando tweets en tiempo real de @{targetUser}...
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Category selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
        <div className="flex-shrink-0 text-zinc-500 text-xs font-mono mr-1 flex items-center gap-1">
          <Filter className="w-3.5 h-3.5 text-purple-400" /> FILTRAR:
        </div>
        {categories.map(cat => (
          <button
            key={cat.value}
            onClick={() => setSelectedCategory(cat.value)}
            className={`cursor-pointer px-3 py-1 text-xs rounded-full font-sans border transition-all ${
              selectedCategory === cat.value
                ? 'bg-purple-500/20 text-purple-300 border-purple-500'
                : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:border-zinc-700'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Tweet container */}
      <div className="space-y-4">
        {isRefreshing ? (
          <div className="space-y-4 animate-pulse">
            {[1, 2, 3].map(n => (
              <div key={n} className="bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-5 h-44" />
            ))}
          </div>
        ) : filteredTweets.length === 0 ? (
          <div className="text-center py-12 bg-zinc-950/40 rounded-xl border border-dashed border-zinc-800">
            <Twitter className="w-8 h-8 text-zinc-600 mx-auto mb-2" />
            <p className="text-sm text-zinc-400">No hay filtraciones cargadas en esta categoría para este canal.</p>
            <p className="text-xs text-zinc-600 mt-1">Intenta actualizar o cambiar el filtro.</p>
          </div>
        ) : (
          filteredTweets.map(tweet => {
            const reactState = localReacts[tweet.id] || { likes: tweet.reactions.likes, liked: false };
            return (
              <div 
                key={tweet.id} 
                className="bg-zinc-900 border border-zinc-800/80 rounded-xl p-5 hover:border-purple-500/40 transition-all duration-300 shadow-lg relative group overflow-hidden"
              >
                {/* Micro Category Banner Tag */}
                <div className="absolute top-0 right-0 py-1 px-3 text-[10px] font-mono rounded-bl bg-purple-950/60 text-purple-300 border-l border-b border-zinc-800/80 uppercase tracking-widest">
                  {tweet.category}
                </div>

                <div className="flex gap-3">
                  {/* Avatar */}
                  <img
                    src={tweet.authorAvatar}
                    alt={tweet.authorName}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-full border border-purple-500/20 object-cover"
                  />

                  {/* Body content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-bold text-sm text-white hover:underline cursor-pointer flex items-center gap-1">
                        {tweet.authorName}
                        {tweet.authorHandle !== 'Bryanviera16767' && (
                          <ShieldCheck className="w-4 h-4 text-cyan-400 fill-cyan-400/20" />
                        )}
                        {tweet.authorHandle === 'Bryanviera16767' && (
                          <Sparkles className="w-4.5 h-4.5 text-purple-400" />
                        )}
                      </span>
                      <span className="text-xs text-zinc-500 font-mono">@{tweet.authorHandle}</span>
                      <span className="text-xs text-zinc-600 font-mono">• {tweet.timestamp}</span>
                    </div>

                    <p className="text-zinc-200 text-sm mt-2 whitespace-pre-wrap leading-relaxed select-text font-sans selection:bg-purple-500 selection:text-white">
                      {tweet.content}
                    </p>

                    {/* Image Attachment (Simulated Media) */}
                    {tweet.hasMedia && tweet.mediaUrl && (
                      <div className="mt-4 rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950/60 group-hover:border-zinc-700/50 transition-colors pointer-events-auto">
                        <img
                          src={tweet.mediaUrl}
                          alt="Leak media"
                          referrerPolicy="no-referrer"
                          className="w-full max-h-72 object-cover hover:scale-102 transition-transform duration-500"
                        />
                      </div>
                    )}

                    {/* Interactions */}
                    <div className="flex items-center justify-between mt-4 border-t border-zinc-800/50 pt-3 max-w-sm">
                      <button className="flex items-center gap-2 text-xs text-zinc-500 hover:text-cyan-400 transition-colors cursor-pointer group/btn">
                        <div className="p-1.5 rounded-full group-hover/btn:bg-cyan-500/10 transition-colors">
                          <MessageCircle className="w-4 h-4" />
                        </div>
                        <span className="font-mono">{tweet.reactions.comments}</span>
                      </button>

                      <button className="flex items-center gap-2 text-xs text-zinc-500 hover:text-emerald-400 transition-colors cursor-pointer group/btn">
                        <div className="p-1.5 rounded-full group-hover/btn:bg-emerald-500/10 transition-colors">
                          <Repeat className="w-4 h-4" />
                        </div>
                        <span className="font-mono">{tweet.reactions.reposts}</span>
                      </button>

                      <button 
                        onClick={() => handleLike(tweet.id, tweet.reactions.likes)}
                        className={`flex items-center gap-2 text-xs transition-colors cursor-pointer group/btn ${
                          reactState.liked ? 'text-rose-500' : 'text-zinc-500 hover:text-rose-500'
                        }`}
                      >
                        <div className={`p-1.5 rounded-full group-hover/btn:bg-rose-500/10 transition-colors ${
                          reactState.liked ? 'fill-rose-500 text-rose-500' : ''
                        }`}>
                          <Heart className="w-4 h-4" />
                        </div>
                        <span className="font-mono">{reactState.likes}</span>
                      </button>

                      <a 
                        href={tweet.tweetUrl} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="flex items-center gap-2 text-xs text-zinc-500 hover:text-white transition-colors cursor-pointer group/btn"
                      >
                        <div className="p-1.5 rounded-full group-hover/btn:bg-zinc-800 transition-colors">
                          <ExternalLink className="w-4 h-4" />
                        </div>
                      </a>
                    </div>

                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
