import { useState, useEffect } from 'react';
import { SIMULATED_TWEETS, COSMETIC_ITEMS, FORTNITE_NEWS } from './data/mockData';
import { Tweet } from './types';
import Navbar from './components/Navbar';
import TwitterFeed from './components/TwitterFeed';
import CosmeticsGrid from './components/CosmeticsGrid';
import NewsSection from './components/NewsSection';
import EmbedInstructions from './components/EmbedInstructions';
import { 
  RefreshCw, Radio, Sparkles, Flame, Clock, Calendar, 
  HelpCircle, Layers, Columns, LayoutGrid, Check, ExternalLink, Twitter, AlertCircle, X
} from 'lucide-react';

// Path to background image generated earlier
const heroBg = '/src/assets/images/fortnite_cyber_rift_bg_1779649717941.png';

export default function App() {
  const [activeSection, setActiveSection] = useState('inicio');
  const [showOfficialWidgets, setShowOfficialWidgets] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);
  const [tweets, setTweets] = useState<Tweet[]>(SIMULATED_TWEETS);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshMessage, setRefreshMessage] = useState('');
  const [viewMode, setViewMode] = useState<'columns' | 'combined'>('combined');

  // Countdown to next Fortnite season/chapter update
  const [timeLeft, setTimeLeft] = useState({
    days: 12,
    hours: 8,
    minutes: 45,
    seconds: 30
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Syncing / Updating feed action handler
  const handleRefresh = () => {
    setIsRefreshing(true);
    setRefreshMessage('Estableciendo conexión con los servidores de Epic Games...');
    
    setTimeout(() => {
      setRefreshMessage('Extrayendo paquetes de tweets encriptados...');
      setTimeout(() => {
        setRefreshMessage('Filtraciones cargadas con éxito v34.20. ✅');
        setTimeout(() => {
          setIsRefreshing(false);
          setRefreshMessage('');
          // Increment random reactions to simulate actual live feed updating
          setTweets(prev => 
            prev.map(t => ({
              ...t,
              reactions: {
                likes: t.reactions.likes + Math.floor(Math.random() * 80) + 20,
                reposts: t.reactions.reposts + Math.floor(Math.random() * 15) + 5,
                comments: t.reactions.comments + Math.floor(Math.random() * 5) + 1,
              }
            }))
          );
        }, 800);
      }, 900);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans antialiased relative overflow-x-hidden selection:bg-purple-600 selection:text-white pb-16">
      
      {/* Background ambient mesh */}
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-purple-950/20 via-cyan-950/5 to-black pointer-events-none z-0" />
      <div className="absolute top-[800px] right-0 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-20 left-0 w-[500px] h-[500px] bg-cyan-600/5 rounded-full blur-[150px] pointer-events-none z-0" />

      {/* Header Sticky Navbar */}
      <Navbar 
        activeSection={activeSection} 
        onSectionChange={setActiveSection}
        onOpenInstructions={() => setShowInstructions(true)}
      />

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 relative z-10 space-y-12">
        
        {/* HERO SECTION DECORATOR (Fortnite dark backdrop) */}
        {activeSection === 'inicio' && (
          <section className="relative rounded-3xl overflow-hidden border border-zinc-900 group shadow-2xl">
            {/* Background Image utilizing our generated asset & glass gradients */}
            <div className="absolute inset-0 z-0 select-none">
              <img 
                src={heroBg}
                alt="RavenLeaks banner"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-60 group-hover:scale-[1.01] transition-transform duration-700 pointer-events-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />
              <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black to-transparent" />
            </div>

            {/* Content box */}
            <div className="relative z-10 p-6 sm:p-10 md:p-16 flex flex-col justify-end min-h-[460px] space-y-6">
              <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/30 rounded-full px-3 py-1 text-xs text-purple-300 font-mono font-bold">
                <Radio className="w-3.5 h-3.5 text-purple-400 animate-pulse" /> FILTRACIONES EN TIEMPO REAL v34.20
              </div>

              <div className="space-y-3 max-w-2xl">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight text-white leading-tight uppercase">
                  Últimos Leaks y <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-purple-300 to-cyan-400 font-black">
                    Filtrados de Fortnite
                  </span>
                </h1>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed font-sans">
                  Bienvenido a <strong>RavenLeaks</strong>. Tu portal definitivo número uno para enterarte de skins encriptadas, cambios sorpresa en el mapa, colaboraciones secretas, y códigos de Epic Games antes que nadie.
                </p>
              </div>

              {/* Sub grid statistics and Countdown clock */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-zinc-800/40">
                
                {/* Countdown */}
                <div className="bg-black/75 backdrop-blur-md p-4 rounded-2xl border border-zinc-800 flex items-center gap-3.5">
                  <div className="p-2.5 bg-cyan-500/15 rounded-xl text-cyan-400">
                    <Clock className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-zinc-500 uppercase">PRÓXIMA UPDATE GRANDE</div>
                    <div className="font-mono text-sm font-bold text-white flex items-center gap-1">
                      <span>{timeLeft.days}d</span>:
                      <span>{timeLeft.hours}h</span>:
                      <span>{timeLeft.minutes}m</span>:
                      <span className="text-cyan-400 w-5 text-right">{timeLeft.seconds}s</span>
                    </div>
                  </div>
                </div>

                {/* Stat 1 */}
                <div className="bg-black/75 backdrop-blur-md p-4 rounded-2xl border border-zinc-800 flex items-center gap-3.5">
                  <div className="p-2.5 bg-purple-500/15 rounded-xl text-purple-400">
                    <Flame className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-zinc-500 uppercase">TIENDA FILTRADA HOY</div>
                    <div className="text-sm font-bold text-white font-mono flex items-center gap-1">
                      14 Nuevos Cosméticos <span className="text-emerald-500 text-[10px] font-medium">+5 Encriptados</span>
                    </div>
                  </div>
                </div>

                {/* Quick actions info */}
                <div className="bg-black/75 backdrop-blur-md p-4 rounded-2xl border border-purple-500/20 flex items-center justify-between gap-2.5 group/card hover:border-purple-500/40 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-purple-500/15 text-purple-400 rounded-xl">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-zinc-500">¿CÓMO INGRESAR TUITS?</div>
                      <div className="text-xs font-semibold text-zinc-300">Aprende a incrustar feeds</div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowInstructions(true)}
                    className="cursor-pointer text-xs font-mono text-cyan-400 hover:underline flex items-center gap-0.5"
                  >
                    Guía →
                  </button>
                </div>

              </div>

            </div>
          </section>
        )}

        {/* FEED SECTION CONTROLLER BAR */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-800 pb-5">
            <div>
              <h2 className="text-2xl font-bold text-white tracking-widest font-sans uppercase flex items-center gap-2">
                <span className="w-1.5 h-6 bg-purple-500 rounded-full" />
                {activeSection === 'inicio' ? 'Muro Principal de Contenido' : ''}
                {activeSection === 'hypex' ? 'Feed Exclusivo @HYPEX' : ''}
                {activeSection === 'jorge_most' ? 'Feed Exclusivo @Jorge_Most' : ''}
                {activeSection === 'mis_posts' ? 'Mis Publicaciones @Bryanviera16767' : ''}
                {activeSection === 'skins' ? 'Próximas Skins y Cosmeticos' : ''}
                {activeSection === 'noticias' ? 'Blog y Noticias Filtradas' : ''}
              </h2>
              <p className="text-xs text-zinc-400 font-mono mt-1">
                {activeSection === 'inicio' ? 'TODA LA INFORMACIÓN EN DIRECTO CON FILTRADORES RECALIBRADOS' : ''}
                {activeSection === 'hypex' ? 'PUBLICACIONES DIRECTAS DE LA COMUNIDAD DATA MINING' : ''}
                {activeSection === 'jorge_most' ? 'VIDEOS, MOCHILAS, PÍCES Y NOTICIAS POR @JORGE_MOST' : ''}
                {activeSection === 'mis_posts' ? 'FILTRACIONES EXCLUSIVAS DE @BRYANVIERA16767 EN RAVENLEAKS' : ''}
                {activeSection === 'skins' ? 'PROYECTO DE ALTA GAMA DE COSMÉTICOS INÉDITOS' : ''}
                {activeSection === 'noticias' ? 'REPORTAJES EXHAUSTIVOS DE ACTUALIZACIONES FORTNITE' : ''}
              </p>
            </div>

            {/* Actions Panel */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Official / Simulated toggle widgets */}
              <div className="flex items-center gap-2 bg-zinc-950 p-2 border border-zinc-800 rounded-xl">
                <span className="text-[10px] font-mono text-zinc-400">Embeds Oficiales:</span>
                <button
                  onClick={() => setShowOfficialWidgets(!showOfficialWidgets)}
                  className={`cursor-pointer px-3 py-1 text-[10px] font-mono rounded-lg transition-all ${
                    showOfficialWidgets 
                      ? 'bg-cyan-500/20 text-cyan-400 font-bold border border-cyan-500/30' 
                      : 'bg-zinc-900 text-zinc-500 border border-zinc-900'
                  }`}
                  title="Cambia a los bloques oficiales del timeline de Twitter"
                >
                  {showOfficialWidgets ? 'ACTIVO (X.com SDK)' : 'DESACTIVADO (Simulado)'}
                </button>
              </div>

              {/* Layout Change toggle (Only for combined general page) */}
              {activeSection === 'inicio' && !showOfficialWidgets && (
                <div className="flex bg-zinc-950 p-1 border border-zinc-800 rounded-xl">
                  <button
                    onClick={() => setViewMode('combined')}
                    className={`cursor-pointer px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1 transition-all ${
                      viewMode === 'combined'
                        ? 'bg-zinc-900 border border-zinc-700 text-white font-bold'
                        : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" /> Combined
                  </button>
                  <button
                    onClick={() => setViewMode('columns')}
                    className={`cursor-pointer px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1 transition-all ${
                      viewMode === 'columns'
                        ? 'bg-zinc-900 border border-zinc-700 text-white font-bold'
                        : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    <Columns className="w-3.5 h-3.5" /> Columnas (3)
                  </button>
                </div>
              )}

              {/* Sync Button */}
              <button
                disabled={isRefreshing}
                onClick={handleRefresh}
                className="cursor-pointer font-sans text-xs font-bold text-white bg-purple-600 hover:bg-purple-500 disabled:opacity-50 px-4 py-2.5 rounded-xl border border-purple-500/30 flex items-center gap-2 shadow-lg shadow-purple-600/10 hover:shadow-purple-600/25 transition-all"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                {isRefreshing ? 'Actualizando...' : 'Actualizar feeds'}
              </button>
            </div>
          </div>

          {/* SINC BAR LOADING SHOWCASE */}
          {isRefreshing && refreshMessage && (
            <div className="bg-purple-950/20 p-4 border border-purple-500/30 rounded-xl flex items-center gap-3 animate-pulse">
              <RefreshCw className="w-4 h-4 text-purple-400 animate-spin" />
              <span className="text-xs font-mono text-purple-300">{refreshMessage}</span>
            </div>
          )}

          {/* DYNAMIC LAYOUT BASED ON NAVIGATION */}
          
          {/* 1. SECCIÓN INICIO */}
          {activeSection === 'inicio' && (
            <div className="space-y-12 animate-fadeIn">
              
              {/* Feeds View: Combined list OR Tri-Column */}
              {viewMode === 'columns' && !showOfficialWidgets ? (
                // Three Columns side by side
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  
                  {/* Column 1: @HYPEX */}
                  <div className="space-y-4">
                    <div className="p-3 bg-gradient-to-r from-purple-950/40 to-black border border-zinc-800 rounded-xl flex items-center justify-between">
                      <span className="text-xs font-bold font-sans text-white">ÚLTIMOS DE @HYPEX</span>
                      <a href="https://x.com/HYPEX" target="_blank" rel="noreferrer" className="text-[10px] text-cyan-400 flex items-center gap-0.5 hover:underline">
                        X Profile <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <TwitterFeed
                      tweets={tweets}
                      filterHandle="HYPEX"
                      showOfficialWidgets={showOfficialWidgets}
                      onRefresh={handleRefresh}
                      isRefreshing={isRefreshing}
                    />
                  </div>

                  {/* Column 2: @Jorge_Most */}
                  <div className="space-y-4">
                    <div className="p-3 bg-gradient-to-r from-purple-955/40 to-black border border-zinc-800 rounded-xl flex items-center justify-between">
                      <span className="text-xs font-bold font-sans text-white">ÚLTIMOS DE @Jorge_Most</span>
                      <a href="https://x.com/Jorge_Most" target="_blank" rel="noreferrer" className="text-[10px] text-cyan-400 flex items-center gap-0.5 hover:underline">
                        X Profile <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <TwitterFeed
                      tweets={tweets}
                      filterHandle="Jorge_Most"
                      showOfficialWidgets={showOfficialWidgets}
                      onRefresh={handleRefresh}
                      isRefreshing={isRefreshing}
                    />
                  </div>

                  {/* Column 3: @Bryanviera16767 */}
                  <div className="space-y-4">
                    <div className="p-3 bg-gradient-to-r from-cyan-950/40 to-black border border-zinc-800 rounded-xl flex items-center justify-between">
                      <span className="text-xs font-bold font-sans text-white">MIS PUBLICACIONES (@Bryanviera16767)</span>
                      <a href="https://x.com/Bryanviera16767" target="_blank" rel="noreferrer" className="text-[10px] text-cyan-400 flex items-center gap-0.5 hover:underline">
                        X Profile <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <TwitterFeed
                      tweets={tweets}
                      filterHandle="Bryanviera16767"
                      showOfficialWidgets={showOfficialWidgets}
                      onRefresh={handleRefresh}
                      isRefreshing={isRefreshing}
                    />
                  </div>

                </div>
              ) : (
                // Combined single feed view
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  
                  {/* Left block and center: All merged tweets */}
                  <div className="lg:col-span-2 space-y-4">
                    <TwitterFeed
                      tweets={tweets}
                      showOfficialWidgets={showOfficialWidgets}
                      onRefresh={handleRefresh}
                      isRefreshing={isRefreshing}
                    />
                  </div>

                  {/* Right Sidebar: Quick upcoming items and manual steps */}
                  <div className="space-y-6">
                    {/* Compact skins showcase preview */}
                    <div className="bg-zinc-900 border border-zinc-800/80 rounded-2xl p-5 space-y-4 shadow-xl">
                      <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                        <span className="text-xs font-bold text-white uppercase tracking-wider">Top Hype Filtrados</span>
                        <button 
                          onClick={() => setActiveSection('skins')}
                          className="text-[10px] text-cyan-400 hover:underline"
                        >
                          Ver todas →
                        </button>
                      </div>

                      <div className="space-y-3">
                        {COSMETIC_ITEMS.slice(0, 3).map(item => (
                          <div key={item.id} className="flex items-center gap-3 p-2 hover:bg-zinc-950/40 rounded-xl transition-colors">
                            <img
                              src={item.imageUrl}
                              alt={item.name}
                              referrerPolicy="no-referrer"
                              className="w-11 h-11 object-cover rounded-lg border border-zinc-800 flex-shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className="text-xs font-semibold text-white truncate">{item.name}</h4>
                              <p className="text-[10px] text-zinc-500 truncate font-mono uppercase">{item.rarity} • {item.type}</p>
                            </div>
                            <span className="text-xs text-amber-500 font-mono font-bold">{item.hypeCount}%</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Fast info embed guide widgets */}
                    <div className="bg-zinc-900 border border-zinc-800/80 rounded-2xl p-5 space-y-3.5 shadow-xl">
                      <div className="flex items-center gap-2 text-cyan-400">
                        <Twitter className="w-4 h-4" />
                        <h4 className="text-xs font-bold uppercase tracking-wider">Configuración de Widgets</h4>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                        ¿Quieres ver tweets de otros filtradores o de tu propia cuenta? Abre nuestra guía de integración haciendo clic en el botón inferior para ver las instrucciones.
                      </p>
                      <button
                        onClick={() => setShowInstructions(true)}
                        className="cursor-pointer w-full text-center bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 py-2.5 rounded-xl text-xs font-mono font-bold text-white transition-all flex items-center justify-center gap-1.5"
                      >
                        <HelpCircle className="w-4 h-4 text-cyan-400" /> LEER GUÍA DE CONFIGURACIÓN
                      </button>
                    </div>

                  </div>

                </div>
              )}

              {/* Sub area: Noticias Grid block */}
              <div className="border-t border-zinc-900 pt-10 space-y-6">
                <div className="flex items-center justify-between pb-2 border-b border-zinc-900">
                  <div>
                    <h3 className="text-lg font-bold text-white uppercase tracking-wider">Destacados y Análisis</h3>
                    <p className="text-xs text-zinc-500">RESÚMENES PROFUNDOS DEL FUTURO DE FORTNITE</p>
                  </div>
                  <button 
                    onClick={() => setActiveSection('noticias')}
                    className="text-xs text-cyan-400 hover:underline"
                  >
                    Ver todas las noticias →
                  </button>
                </div>
                <NewsSection news={FORTNITE_NEWS} />
              </div>

            </div>
          )}

          {/* 2. TAB DE @HYPEX EXCLUSIVO */}
          {activeSection === 'hypex' && (
            <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
              <TwitterFeed
                tweets={tweets}
                filterHandle="HYPEX"
                showOfficialWidgets={showOfficialWidgets}
                onRefresh={handleRefresh}
                isRefreshing={isRefreshing}
              />
            </div>
          )}

          {/* 3. TAB DE @JORGE_MOST EXCLUSIVO */}
          {activeSection === 'jorge_most' && (
            <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
              <TwitterFeed
                tweets={tweets}
                filterHandle="Jorge_Most"
                showOfficialWidgets={showOfficialWidgets}
                onRefresh={handleRefresh}
                isRefreshing={isRefreshing}
              />
            </div>
          )}

          {/* 4. TAB DE MIS POSTS / @BRYANVIERA16767 EXCLUSIVO */}
          {activeSection === 'mis_posts' && (
            <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
              <div className="bg-gradient-to-r from-cyan-950/20 to-purple-950/20 p-5 border border-purple-500/20 rounded-2xl flex items-center justify-between mb-2">
                <div>
                  <h4 className="text-sm font-bold text-white">Canal Oficial de Bryan Viera</h4>
                  <p className="text-xs text-zinc-400 font-sans mt-0.5">Reportes y predicciones de skins exclusivas del creador de RavenLeaks.</p>
                </div>
                <a 
                  href="https://x.com/Bryanviera16767" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="bg-purple-600 hover:bg-purple-500 text-white font-mono text-xs font-bold py-1.5 px-3 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Twitter className="w-3.5 h-3.5" /> Seguir en X
                </a>
              </div>
              <TwitterFeed
                tweets={tweets}
                filterHandle="Bryanviera16767"
                showOfficialWidgets={showOfficialWidgets}
                onRefresh={handleRefresh}
                isRefreshing={isRefreshing}
              />
            </div>
          )}

          {/* 5. TAB DE SKINS Y PRÓXIMAS SKINS */}
          {activeSection === 'skins' && (
            <div className="animate-fadeIn">
              <CosmeticsGrid items={COSMETIC_ITEMS} />
            </div>
          )}

          {/* 6. TAB DE NOTICIAS */}
          {activeSection === 'noticias' && (
            <div className="animate-fadeIn max-w-5xl mx-auto">
              <NewsSection news={FORTNITE_NEWS} />
            </div>
          )}

        </section>

      </main>

      {/* FOOTER */}
      <footer className="mt-20 border-t border-zinc-900 bg-zinc-950/40 py-10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 select-none">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
              <Flame className="w-4 h-4 text-white fill-white" />
            </div>
            <div>
              <span className="text-sm font-bold text-white uppercase tracking-wider font-sans">
                Raven<span className="text-cyan-400">Leaks</span>
              </span>
              <p className="text-[10px] text-zinc-600 font-mono -mt-1">ULTIMOS FILTRADOS DE FORTNITE</p>
            </div>
          </div>

          <div className="text-center md:text-right space-y-1.5">
            <p className="text-xs text-zinc-500 font-sans">
              &copy; {new Date().getFullYear()} RavenLeaks. Creado por <strong>Bryan Viera (@Bryanviera16767)</strong>.
            </p>
            <p className="text-[10px] text-zinc-600 font-mono">
              Este sitio no está afiliado con Epic Games, Inc. ni Fortnite. Todas las marcas registradas pertenecen a sus respectivos dueños.
            </p>
          </div>
        </div>
      </footer>

      {/* INSTRUCTIONS GUIDE MODAL */}
      {showInstructions && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fadeIn">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-zinc-950/90 border border-zinc-800 shadow-2xl">
            <button
              onClick={() => setShowInstructions(false)}
              className="cursor-pointer absolute top-4 right-4 p-2 text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 rounded-full transition-all border border-zinc-800"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="p-1 sm:p-2">
              <EmbedInstructions />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
