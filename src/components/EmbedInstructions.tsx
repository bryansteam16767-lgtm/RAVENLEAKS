import { useState } from 'react';
import { HelpCircle, Copy, Check, Terminal, FileCode, Twitter, ArrowRight } from 'lucide-react';

export default function EmbedInstructions() {
  const [copiedStep, setCopiedStep] = useState<number | null>(null);

  const copyToClipboard = (text: string, stepIndex: number) => {
    navigator.clipboard.writeText(text);
    setCopiedStep(stepIndex);
    setTimeout(() => setCopiedStep(null), 2000);
  };

  const steps = [
    {
      title: '1. Genera el código en publish.twitter.com',
      description: 'Ingresa a publish.twitter.com y pega el enlace del usuario de Twitter/X (ej. https://x.com/HYPEX). Selecciona "Embedded Timeline" y personaliza los colores (puedes elegir Tema Oscuro). Copia el código HTML generado.',
      code: '<a class="twitter-timeline" data-theme="dark" href="https://twitter.com/HYPEX?ref_src=twsrc%5Etfw">Tweets by HYPEX</a>'
    },
    {
      title: '2. Carga el script oficial de widgets de Twitter',
      description: 'Twitter requiere un script para interpretar las etiquetas blockquote y convertirlas en hermosos widgets interactivos en tiempo real. En este proyecto ya lo hemos automatizado dinámicamente, pero si editas tu index.html, puedes agregarlo al pie del body:',
      code: '<script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>'
    },
    {
      title: '3. Activa los Web Embeds en la pestaña superior de feeds',
      description: 'Nuestra plataforma cuenta con un toggle directo llamado "Mostrar Embeds de Twitter Oficiales". Al activarlo, verás las cajas oficiales directamente integradas. Para editarlas en el código fuente de forma estática, puedes abrir el archivo src/components/TwitterFeed.tsx.',
      code: '// Busca el renderizado de TwitterFeed\n// Reemplaza por tu etiqueta <iframe src="..." /> o blockquote'
    }
  ];

  return (
    <div className="bg-zinc-900 border border-purple-500/20 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
      {/* Background neon elements */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="flex items-center gap-3 mb-6 border-b border-zinc-800 pb-4">
        <div className="p-2 bg-purple-500/10 text-purple-400 rounded-lg">
          <HelpCircle className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold font-sans tracking-tight text-white flex items-center gap-2">
            Instrucciones de Embeds de X/Twitter
          </h2>
          <p className="text-xs text-zinc-400 font-mono">CÓMO PERSONALIZAR LOS TUITS DE HYPEX, JORGE_MOST Y BRYANVIERA</p>
        </div>
      </div>

      <p className="text-zinc-300 text-sm mb-6 leading-relaxed">
        Para que tu web muestre feeds interactivos directos desde Twitter de forma estática permanente, sigue estos sencillos pasos. Mientras tanto, hemos programado una <strong>simulación hiperrealista de tuit interactivo</strong> que funciona inmediatamente sin ralentizar tu navegador.
      </p>

      <div className="space-y-6">
        {steps.map((step, idx) => (
          <div key={idx} className="bg-zinc-950/60 rounded-xl p-5 border border-zinc-800 hover:border-purple-500/30 transition-colors">
            <div className="flex items-start justify-between gap-4 mb-3">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <span className="flex items-center justify-center w-5 h-5 rounded bg-cyan-500/20 text-cyan-400 text-xs font-mono">
                  {idx + 1}
                </span>
                {step.title}
              </h3>
              <button
                onClick={() => copyToClipboard(step.code, idx)}
                className="text-zinc-500 hover:text-cyan-400 transition-colors p-1 hover:bg-zinc-900 rounded"
                title="Copiar código"
              >
                {copiedStep === idx ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
            <p className="text-xs text-zinc-400 mb-3 leading-relaxed">
              {step.description}
            </p>
            <div className="relative">
              <pre className="text-[11px] font-mono bg-zinc-950 p-3 rounded-md overflow-x-auto text-cyan-300/90 border border-zinc-800">
                <code>{step.code}</code>
              </pre>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-purple-950/40 to-cyan-950/40 rounded-xl border border-purple-500/30 flex items-center gap-3">
        <Twitter className="w-5 h-5 text-cyan-400 flex-shrink-0" />
        <span className="text-xs text-zinc-300">
          <strong>Tip pro:</strong> Puedes integrar los widgets agregando un visor dinámico de tweets o habilitando la opción interactiva de widget en el panel superior para testear en el acto.
        </span>
      </div>
    </div>
  );
}
