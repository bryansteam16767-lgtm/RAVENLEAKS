import { useState } from 'react';
import { Menu, X, Twitter, Flame, HelpCircle } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  onOpenInstructions: () => void;
}

export default function Navbar({ activeSection, onSectionChange, onOpenInstructions }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'hypex', label: 'HYPEX Feed' },
    { id: 'jorge_most', label: 'Jorge_Most Feed' },
    { id: 'mis_posts', label: 'Mis Posts' },
    { id: 'skins', label: 'Próximas Skins' },
    { id: 'noticias', label: 'Noticias' },
  ];

  const handleNavClick = (id: string) => {
    onSectionChange(id);
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-black/85 backdrop-blur-md border-b border-zinc-900 px-4 sm:px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo */}
        <div 
          onClick={() => handleNavClick('inicio')}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-9 h-9 bg-gradient-to-tr from-purple-600 via-purple-500 to-cyan-400 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/10 group-hover:shadow-purple-500/25 transition-all">
            <Flame className="w-5 h-5 text-zinc-950 fill-white group-hover:scale-110 transition-transform duration-300" />
          </div>
          <div>
            <span className="text-xl font-extrabold text-white tracking-widest font-sans uppercase group-hover:text-purple-400 transition-colors">
              Raven<span className="text-cyan-400 font-medium">Leaks</span>
            </span>
            <div className="text-[8px] font-mono tracking-widest text-zinc-500 uppercase -mt-1 hidden sm:block">
              Fortnite Filtraciones v34.20
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1 bg-zinc-950/80 p-1 border border-zinc-800 rounded-full">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`cursor-pointer px-4 py-1.5 text-xs font-semibold rounded-full font-sans transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-md shadow-purple-500/10 font-bold'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900/40'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Instructions trigger and social links */}
        <div className="hidden sm:flex items-center gap-2.5">
          <button
            onClick={onOpenInstructions}
            className="cursor-pointer flex items-center gap-1.5 text-xs font-mono font-bold text-cyan-400 bg-cyan-950/20 hover:bg-cyan-950/45 px-3.5 py-2 rounded-xl border border-cyan-800/30 hover:border-cyan-700/50 transition-all shadow-sm"
          >
            <HelpCircle className="w-3.5 h-3.5" /> GUÍA EMBEDS
          </button>

          <a
            href="https://x.com/Bryanviera16767"
            target="_blank"
            rel="noreferrer"
            className="p-2 bg-zinc-900 hover:bg-purple-600 border border-zinc-800 hover:border-purple-500/50 text-zinc-400 hover:text-white rounded-xl transition-all shadow-sm"
            title="Sigue a Bryan Viera en X"
          >
            <Twitter className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800/80 rounded-xl transition-colors cursor-pointer"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden mt-4 pt-4 border-t border-zinc-900 space-y-2 animate-fadeIn">
          <div className="flex flex-col gap-1 bg-zinc-950 p-2 rounded-xl border border-zinc-900">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`cursor-pointer w-full text-left px-4 py-2 text-sm font-sans rounded-lg transition-colors ${
                    isActive
                      ? 'bg-purple-600 text-white font-bold'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between p-2">
            <button
              onClick={() => {
                onOpenInstructions();
                setIsOpen(false);
              }}
              className="cursor-pointer flex items-center gap-1.5 text-xs font-mono font-bold text-cyan-400 bg-cyan-950/20 hover:bg-cyan-950/45 px-4 py-2.5 rounded-lg border border-cyan-800/30"
            >
              <HelpCircle className="w-4 h-4" /> GUÍA EMBEDS DE TWITTER
            </button>

            <a
              href="https://x.com/Bryanviera16767"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white rounded-lg transition-colors flex items-center justify-center gap-1 text-xs"
            >
              <Twitter className="w-4 h-4" /> @Bryanviera16767
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
