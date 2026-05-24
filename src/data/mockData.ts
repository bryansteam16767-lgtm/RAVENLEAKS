import { Tweet, CosmeticItem, NewsItem } from '../types';

export const SIMULATED_TWEETS: Tweet[] = [
  // @HYPEX
  {
    id: 'hypex_1',
    authorName: 'HYPEX',
    authorHandle: 'HYPEX',
    authorAvatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&q=80',
    content: '🚨 FILTRADO: ¡Próxima colaboración de Fortnite x Cyberpunk 2077 para finales de esta temporada! Incluirá la skin de Keanu Reeves (Johnny Silverhand) reactiva y un planeador del auto del futuro. ¿Están listos? 🔥🎮',
    timestamp: 'Hace 15 minutos',
    reactions: { likes: 14200, reposts: 3200, comments: 856 },
    tweetUrl: 'https://x.com/HYPEX',
    category: 'collab',
    hasMedia: true,
    mediaUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'hypex_2',
    authorName: 'HYPEX',
    authorHandle: 'HYPEX',
    authorAvatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&q=80',
    content: '🚨 NUEVA ARMA EN CAMINO: El "Fusil de Plasma Neón" ha sido añadido a los archivos encriptados en la actualización de hoy. Inflige daño de escudo continuo. Estadísticas:\n• Daño: 34\n• Cadencia: 7.5\n• Cargador: 30',
    timestamp: 'Hace 2 horas',
    reactions: { likes: 9800, reposts: 1400, comments: 340 },
    tweetUrl: 'https://x.com/HYPEX',
    category: 'weapon',
    hasMedia: false,
  },
  {
    id: 'hypex_3',
    authorName: 'HYPEX',
    authorHandle: 'HYPEX',
    authorAvatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&q=80',
    content: '🗺️ CAMBIOS EN EL MAPA: La zona central se convertirá en un lago de magma neón morado a partir de la próxima semana según los scripts de terreno actualizados. Esto iniciará el minievento de final de temporada de RavenLeaks. 👀',
    timestamp: 'Hace 5 horas',
    reactions: { likes: 18500, reposts: 4100, comments: 920 },
    tweetUrl: 'https://x.com/HYPEX',
    category: 'map',
    hasMedia: true,
    mediaUrl: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=800&q=80',
  },

  // @Jorge_Most
  {
    id: 'jorge_1',
    authorName: 'JorgeMost',
    authorHandle: 'Jorge_Most',
    authorAvatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=150&q=80',
    content: '¡HOLA AMIGOS! 🔥 Nueva actualización v34.20 ya disponible en los servidores de pruebas. Se filtran estas mochilas y gestos exclusivos que llegarán a la tienda de Fortnite el próximo viernes. Definitivamente la skin de cuervo neón es una locura total. 💜👇',
    timestamp: 'Hace 45 minutos',
    reactions: { likes: 4500, reposts: 590, comments: 180 },
    tweetUrl: 'https://x.com/Jorge_Most',
    category: 'skins',
    hasMedia: true,
    mediaUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'jorge_2',
    authorName: 'JorgeMost',
    authorHandle: 'Jorge_Most',
    authorAvatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=150&q=80',
    content: '🚨 ¡CONFIRMADO! Estaremos recibiendo el evento de Star Wars con el regreso del sable láser cyber-morado y misiones exclusivas con recompensas gratuitas. ¿Quién va a jugar este modo conmigo? 🍿🚀',
    timestamp: 'Hace 3 horas',
    reactions: { likes: 6200, reposts: 820, comments: 290 },
    tweetUrl: 'https://x.com/Jorge_Most',
    category: 'event',
    hasMedia: false,
  },

  // @Bryanviera16767
  {
    id: 'bryan_1',
    authorName: 'Bryan Viera',
    authorHandle: 'Bryanviera16767',
    authorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    content: '🎮 Mi predicción y filtrado propio: Revisando las líneas de comandos de Epic Launcher, el evento del "Agujero de Cuervo Morado" está agendado para el 15 de Junio. ¡Atentos todos a las transmisiones en vivo! #Fortnite #RavenLeaks 🌌',
    timestamp: 'Hace 1 hora',
    reactions: { likes: 1120, reposts: 240, comments: 45 },
    tweetUrl: 'https://x.com/Bryanviera16767',
    category: 'event',
    hasMedia: true,
    mediaUrl: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'bryan_2',
    authorName: 'Bryan Viera',
    authorHandle: 'Bryanviera16767',
    authorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    content: '🌌 ¡Nuevas filtraciones para las skins exclusivas creadas por la comunidad de RavenLeaks! Se ha renderizado el prototipo 3D y se ve increíble con los colores morado y cian neón. ¡Se viene fuerte! 🔥💜💎',
    timestamp: 'Hace 4 horas',
    reactions: { likes: 890, reposts: 112, comments: 32 },
    tweetUrl: 'https://x.com/Bryanviera16767',
    category: 'skins',
    hasMedia: false,
  }
];

export const COSMETIC_ITEMS: CosmeticItem[] = [
  {
    id: 'skin_1',
    name: 'Raven Neón Cyber',
    description: 'El guardián cibernético de la grieta morada. Se ilumina con cada baja.',
    rarity: 'legendary',
    type: 'skin',
    imageUrl: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=400&q=80',
    status: 'filtrado',
    estimatedDate: 'Próxima actualización v34.20',
    hypeCount: 94,
    votes: { hype: 1240, meh: 82 }
  },
  {
    id: 'skin_2',
    name: 'Samurái de Plasma',
    description: 'Espada cargada de energía cyan de las profundidades del mapa.',
    rarity: 'epic',
    type: 'skin',
    imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=400&q=80',
    status: 'confirmado',
    estimatedDate: 'Capítulo 6 - Temporada 3',
    hypeCount: 88,
    votes: { hype: 950, meh: 110 }
  },
  {
    id: 'pick_3',
    name: 'Pico Grieta Cuervo',
    description: 'Canaliza la fuerza del vacío en cada impacto.',
    rarity: 'rare',
    type: 'pickaxe',
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=400&q=80',
    status: 'filtrado',
    estimatedDate: 'Tienda de Objetos (12 de Junio)',
    hypeCount: 75,
    votes: { hype: 420, meh: 56 }
  },
  {
    id: 'skin_4',
    name: 'Sombra de Bryan Viera',
    description: 'Inspiración cyberpunk directa del hacker de leaks Bryan.',
    rarity: 'icon',
    type: 'skin',
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=400&q=80',
    status: 'encriptado',
    estimatedDate: 'Evento Secreto RavenLeaks',
    hypeCount: 97,
    votes: { hype: 2310, meh: 48 }
  },
  {
    id: 'skin_5',
    name: 'Spider-Gwen Cyber Punk',
    description: 'La heroína del multiverso con toques neón morado y cian.',
    rarity: 'marvel',
    type: 'skin',
    imageUrl: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?auto=format&fit=crop&w=400&q=80',
    status: 'filtrado',
    estimatedDate: 'Pase de Batalla Próximo',
    hypeCount: 92,
    votes: { hype: 1780, meh: 94 }
  },
  {
    id: 'glider_6',
    name: 'AlaDelta Caza Cero',
    description: 'Planea por el cielo con propulsión de materia oscura.',
    rarity: 'starwars',
    type: 'glider',
    imageUrl: 'https://images.unsplash.com/photo-1627856013091-fed6e4e30025?auto=format&fit=crop&w=400&q=80',
    status: 'confirmado',
    estimatedDate: 'Evento Star Wars (4 de Mayo Re-run)',
    hypeCount: 81,
    votes: { hype: 680, meh: 112 }
  }
];

export const FORTNITE_NEWS: NewsItem[] = [
  {
    id: 'news_1',
    title: 'Filtración masiva de la actualización de mitad de Temporada',
    summary: 'Nuevos archivos encriptados apuntan a un enorme cataclismo en el centro del mapa que cambiará la movilidad para siempre.',
    content: 'Los mineros de datos de RavenLeaks, liderados por reportes de HYPEX y Jorge_Most, han descubierto que el parche v34.20 pesa más de 5GB de lo planeado debido a terreno modificado para un evento en tiempo real. Se especula con la aparición de un "Efecto Vacío" donde la gravedad disminuirá drásticamente en todo el mapa.',
    date: '24 de Mayo, 2026',
    author: '@HYPEX',
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80',
    tags: ['Actualización', 'Parche', 'Grieta']
  },
  {
    id: 'news_2',
    title: 'Primeros detalles del Pase de Batalla de la Siguiente Temporada',
    summary: 'Colaboraciones brutales, skins cyberpunk y el retorno de la mítica rareza icon con creadores de contenido.',
    content: 'De acuerdo a Bryan Viera y filtraciones indirectas en la Epic Games Store, el próximo pase de batalla girará en torno a un futuro apocalíptico iluminado por luces de neón. El nombre en código de la temporada es "Rift Neon". Esperamos al menos 8 skins completas dentro del pase con estilos súper detallados.',
    date: '22 de Mayo, 2026',
    author: '@Bryanviera16767',
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80',
    tags: ['Pase de Batalla', 'Filtración', 'Skins']
  }
];
