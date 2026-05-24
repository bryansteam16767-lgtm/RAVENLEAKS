import { useState } from 'react';
import { NewsItem } from '../types';
import { Calendar, User, Eye, ArrowUpRight, ArrowLeft } from 'lucide-react';

interface NewsSectionProps {
  news: NewsItem[];
}

export default function NewsSection({ news }: NewsSectionProps) {
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(null);

  if (selectedArticle) {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl max-w-4xl mx-auto">
        <button
          onClick={() => setSelectedArticle(null)}
          className="cursor-pointer inline-flex items-center gap-2 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors bg-cyan-950/25 px-3 py-1.5 rounded-lg border border-cyan-800/30"
        >
          <ArrowLeft className="w-4 h-4" /> VOLVER A NOTICIAS
        </button>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 font-mono">
            <span className="flex items-center gap-1.5 text-purple-400">
              <User className="w-3.5 h-3.5" /> {selectedArticle.author}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" /> {selectedArticle.date}
            </span>
          </div>

          <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight">
            {selectedArticle.title}
          </h1>

          <p className="text-sm font-semibold text-zinc-300 border-l-2 border-purple-500 pl-4 py-1 leading-relaxed italic">
            {selectedArticle.summary}
          </p>
        </div>

        <img
          src={selectedArticle.imageUrl}
          alt={selectedArticle.title}
          referrerPolicy="no-referrer"
          className="w-full max-h-96 object-cover rounded-xl border border-zinc-800"
        />

        <div className="text-zinc-300 text-sm leading-relaxed space-y-4 font-sans select-text">
          {selectedArticle.content.split('\n\n').map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2 border-t border-zinc-800 pt-4">
          {selectedArticle.tags.map((tag, idx) => (
            <span key={idx} className="bg-zinc-950 border border-zinc-800 rounded-full px-3 py-1 text-[10px] font-mono text-zinc-400">
              #{tag}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {news.map(item => (
          <div
            key={item.id}
            className="bg-zinc-900 border border-zinc-800/80 rounded-2xl overflow-hidden hover:border-cyan-500/30 transition-all duration-300 flex flex-col group shadow-lg"
          >
            {/* Thumbnail */}
            <div className="h-48 overflow-hidden relative bg-zinc-950">
              <img
                src={item.imageUrl}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                {item.tags.map((tag, idx) => (
                  <span key={idx} className="bg-zinc-900/90 py-0.5 px-2 text-[9px] text-zinc-400 font-mono rounded select-none uppercase tracking-wider border border-zinc-800">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Content Body */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
                  <span className="text-cyan-400 font-semibold">{item.author}</span>
                  <span>{item.date}</span>
                </div>
                
                <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors line-clamp-2">
                  {item.title}
                </h3>
                
                <p className="text-xs text-zinc-400 line-clamp-3 leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <button
                onClick={() => setSelectedArticle(item)}
                className="cursor-pointer w-full text-center text-xs font-mono text-white bg-zinc-950 hover:bg-zinc-800 border border-zinc-800/80 hover:border-zinc-700 py-2.5 rounded-xl transition-all duration-300 flex items-center justify-center gap-1 text-purple-400 group-hover:text-white"
              >
                LEER ANÁLISIS COMPLETO <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
