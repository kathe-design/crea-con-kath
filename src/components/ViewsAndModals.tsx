import React, { useState } from 'react';
import { toJpeg, toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import {
  Copy,
  Download,
  ExternalLink,
  FolderPlus,
  KeyRound,
  LayoutTemplate,
  Loader2,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  BOARD_TEMPLATES,
  CURATED_IMAGES,
  QUICK_LEFT_PHRASES,
  RIGHT_PHRASES,
} from '../data/catalog';
import { getGoogleApiConfig, saveGoogleApiConfig } from '../lib/imageSearch';
import { useVisionBoardStore } from '../store/useVisionBoardStore';

export const PlantillasView: React.FC = () => {
  const { loadDocument } = useVisionBoardStore();

  return (
    <div className="flex-1 overflow-y-auto p-6 lg:p-10 max-w-6xl mx-auto w-full">
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-[#0D7A5F] flex items-center gap-2">
          <LayoutTemplate className="w-6 h-6" />
          Plantillas de Vision Board
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Elige una plantilla prediseñada para empezar rápido y personalízala a tu estilo.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {BOARD_TEMPLATES.map((tpl) => (
          <div
            key={tpl.id}
            className="bg-white rounded-2xl border border-purple-100 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow"
          >
            <div className="aspect-[4/3] bg-purple-50/50 p-3 grid grid-cols-3 gap-1.5">
              {tpl.document.cells.slice(0, 6).map((c) => (
                <div key={c.id} className="rounded-lg overflow-hidden bg-slate-200">
                  {c.imageUrl && (
                    <img
                      src={c.imageUrl}
                      alt={c.imageAlt || ''}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-slate-800">{tpl.name}</h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-700 text-[11px] font-semibold">
                    {tpl.badge}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1">{tpl.description}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  loadDocument({
                    ...tpl.document,
                    id: `board-${Date.now()}`,
                    updatedAt: new Date().toISOString(),
                  })
                }
                className="w-full py-2 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Usar esta plantilla
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const InspiracionView: React.FC = () => {
  const { placeImageSmart, setActiveTab } = useVisionBoardStore();

  return (
    <div className="flex-1 overflow-y-auto p-6 lg:p-10 max-w-6xl mx-auto w-full">
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-[#0D7A5F] flex items-center gap-2">
          <Sparkles className="w-6 h-6" />
          Galería de Inspiración
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Haz clic en cualquier imagen para enviarla directamente a tu Vision Board actual.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {CURATED_IMAGES.map((img) => (
          <button
            key={img.id}
            type="button"
            onClick={() => {
              placeImageSmart(img.url, img.alt);
              setActiveTab('board');
            }}
            className="group relative aspect-square rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 hover:ring-2 hover:ring-purple-500 transition-all cursor-pointer text-left"
          >
            <img
              src={img.thumbUrl}
              alt={img.alt}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-3">
              <span className="inline-block px-2 py-0.5 rounded-full bg-white/90 text-[10px] font-bold text-purple-800 mb-1">
                {img.category}
              </span>
              <p className="text-xs text-white font-medium line-clamp-1">{img.alt}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export const MisDisenosView: React.FC = () => {
  const {
    savedDesigns,
    loadDocument,
    createNewBoard,
    deleteSavedDesign,
    duplicateSavedDesign,
  } = useVisionBoardStore();

  return (
    <div className="flex-1 overflow-y-auto p-6 lg:p-10 max-w-6xl mx-auto w-full">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0D7A5F]">Mis diseños</h1>
          <p className="text-sm text-slate-600 mt-1">
            Tus Vision Boards guardados automáticamente en este navegador.
          </p>
        </div>
        <button
          type="button"
          onClick={createNewBoard}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#0D7A5F] hover:bg-[#09624c] text-white text-sm font-semibold cursor-pointer"
        >
          <FolderPlus className="w-4 h-4" />
          <span>Nuevo Vision Board</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {savedDesigns.map((design) => (
          <div
            key={design.id}
            className="bg-white rounded-2xl border border-purple-100 shadow-sm p-4 flex flex-col justify-between gap-3"
          >
            <div
              onClick={() => loadDocument(design)}
              className="aspect-[4/3] rounded-xl bg-slate-50 p-2 grid grid-cols-3 gap-1 overflow-hidden cursor-pointer hover:opacity-90"
            >
              {design.cells.slice(0, 6).map((c) => (
                <div key={c.id} className="rounded bg-slate-200 overflow-hidden">
                  {c.imageUrl && (
                    <img
                      src={c.imageUrl}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              ))}
            </div>

            <div>
              <h3 className="font-bold text-slate-800 truncate">
                {design.title} {design.titleHighlight}
              </h3>
              <p className="text-[11px] text-slate-500">
                Actualizado: {new Date(design.updatedAt).toLocaleString('es-ES')}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => loadDocument(design)}
                className="flex-1 py-1.5 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold cursor-pointer"
              >
                Abrir
              </button>
              <button
                type="button"
                onClick={() => duplicateSavedDesign(design.id)}
                title="Duplicar"
                className="p-2 rounded-full border border-slate-200 hover:bg-purple-50 text-slate-600 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => deleteSavedDesign(design.id)}
                title="Eliminar"
                className="p-2 rounded-full border border-slate-200 hover:bg-rose-50 text-rose-600 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ExportModal: React.FC<{
  exportRef: React.RefObject<HTMLDivElement | null>;
}> = ({ exportRef }) => {
  const { isExportOpen, setExportOpen, doc, setSelectedCellId, setSelectedOverlayId } =
    useVisionBoardStore();
  const [format, setFormat] = useState<'png' | 'jpg' | 'pdf'>('png');
  const [scale, setScale] = useState<1 | 2 | 3>(2);
  const [exporting, setExporting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isExportOpen) return null;

  const handleExport = async () => {
    const node = exportRef.current;
    if (!node) return;
    setExporting(true);
    setErrorMsg(null);
    setSelectedCellId(null);
    setSelectedOverlayId(null);

    try {
      const filter = (el: HTMLElement) => !el.classList?.contains('no-export');
      const filename = `${doc.title.toLowerCase().replace(/\s+/g, '-')}-${doc.titleHighlight || 'board'}`;

      if (format === 'png') {
        const dataUrl = await toPng(node, { pixelRatio: scale, filter, cacheBust: true });
        const link = document.createElement('a');
        link.download = `${filename}.png`;
        link.href = dataUrl;
        link.click();
      } else if (format === 'jpg') {
        const dataUrl = await toJpeg(node, {
          pixelRatio: scale,
          quality: 0.95,
          filter,
          cacheBust: true,
        });
        const link = document.createElement('a');
        link.download = `${filename}.jpg`;
        link.href = dataUrl;
        link.click();
      } else {
        const dataUrl = await toPng(node, { pixelRatio: scale, filter, cacheBust: true });
        const pdf = new jsPDF({ orientation: 'portrait', unit: 'px', format: 'a4' });
        const pdfW = pdf.internal.pageSize.getWidth();
        const pdfH = (node.offsetHeight * pdfW) / node.offsetWidth;
        pdf.addImage(dataUrl, 'PNG', 0, 20, pdfW, pdfH);
        pdf.save(`${filename}.pdf`);
      }
      setExportOpen(false);
    } catch {
      setErrorMsg(
        'Algunas imágenes externas bloquean la exportación directa por CORS. Prueba usando imágenes subidas localmente o de la galería.'
      );
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-800">Descargar Vision Board</h3>
          <button
            type="button"
            onClick={() => setExportOpen(false)}
            className="p-1 rounded-full hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3 text-sm">
          <div>
            <label className="block font-semibold text-slate-700 mb-1.5">Formato</label>
            <div className="grid grid-cols-3 gap-2">
              {(['png', 'jpg', 'pdf'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFormat(f)}
                  className={`py-2 rounded-xl border font-bold uppercase text-xs cursor-pointer ${
                    format === f
                      ? 'border-purple-600 bg-purple-50 text-purple-800'
                      : 'border-slate-200 text-slate-600 hover:border-purple-300'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1.5">Calidad</label>
            <div className="grid grid-cols-3 gap-2">
              {([1, 2, 3] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setScale(s)}
                  className={`py-2 rounded-xl border font-semibold text-xs cursor-pointer ${
                    scale === s
                      ? 'border-purple-600 bg-purple-50 text-purple-800'
                      : 'border-slate-200 text-slate-600 hover:border-purple-300'
                  }`}
                >
                  {s}x {s === 2 ? '(Ideal)' : s === 3 ? '(Ultra)' : ''}
                </button>
              ))}
            </div>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
            {errorMsg}
          </div>
        )}

        <button
          type="button"
          disabled={exporting}
          onClick={handleExport}
          className="w-full py-2.5 rounded-full bg-[#0D7A5F] hover:bg-[#09624c] text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
        >
          {exporting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Download className="w-4 h-4" />
          )}
          <span>{exporting ? 'Generando archivo...' : 'Descargar ahora'}</span>
        </button>
      </div>
    </div>
  );
};

export const PhrasesModal: React.FC = () => {
  const { isPhrasesModalOpen, setPhrasesModalOpen, addOverlay } = useVisionBoardStore();
  const [query, setQuery] = useState('');
  const [customPhrase, setCustomPhrase] = useState('');

  if (!isPhrasesModalOpen) return null;

  const allPhrases = [...QUICK_LEFT_PHRASES, ...RIGHT_PHRASES].filter((p) =>
    p.text.toLowerCase().includes(query.toLowerCase())
  );

  const insertPhrase = (text: string, bgColor = '#EAE2F8') => {
    addOverlay({
      type: 'phrase',
      x: 22,
      y: 44,
      width: 56,
      height: 10,
      rotation: 0,
      content: text,
      style: {
        color: '#1E293B',
        backgroundColor: bgColor,
        fontFamily: 'hand',
        fontSize: 20,
        frameVariant: 'brush-strip',
      },
    });
    setPhrasesModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-4 max-h-[85vh] flex flex-col">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-[#0D7A5F]">Biblioteca de Frases</h3>
          <button
            type="button"
            onClick={() => setPhrasesModalOpen(false)}
            className="p-1 rounded-full hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filtrar frases..."
            className="w-full pl-9 pr-3 py-2 rounded-full border border-slate-200 text-xs focus:outline-none focus:border-purple-400"
          />
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={customPhrase}
            onChange={(e) => setCustomPhrase(e.target.value)}
            placeholder="Escribe tu propia frase inspiradora..."
            className="flex-1 px-3 py-2 rounded-full border border-purple-200 text-xs focus:outline-none focus:border-purple-500"
          />
          <button
            type="button"
            disabled={!customPhrase.trim()}
            onClick={() => {
              insertPhrase(customPhrase.trim(), '#FCE7F3');
              setCustomPhrase('');
            }}
            className="px-4 py-2 rounded-full bg-purple-600 text-white text-xs font-semibold flex items-center gap-1 disabled:opacity-40 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Agregar</span>
          </button>
        </div>

        <div className="overflow-y-auto studio-scroll space-y-2 pr-1">
          {allPhrases.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => insertPhrase(p.text, p.bgColor)}
              style={{ backgroundColor: p.bgColor }}
              className="w-full text-left px-4 py-2.5 rounded-xl font-handwriting text-lg font-semibold text-slate-800 hover:brightness-95 cursor-pointer flex items-center justify-between"
            >
              <span>{p.text}</span>
              <span className="font-sans text-[10px] px-2 py-0.5 rounded-full bg-white/70 text-slate-600">
                {p.category}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export const GoogleApiModal: React.FC = () => {
  const { isApiConfigOpen, setApiConfigOpen } = useVisionBoardStore();
  const initial = getGoogleApiConfig();
  const [apiKey, setApiKey] = useState(initial.apiKey);
  const [cx, setCx] = useState(initial.cx);

  if (!isApiConfigOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <KeyRound className="w-5 h-5 text-purple-600" />
            <span>Google Imágenes API (Gratuita)</span>
          </h3>
          <button
            type="button"
            onClick={() => setApiConfigOpen(false)}
            className="p-1 rounded-full hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-3 rounded-xl bg-purple-50/80 border border-purple-100 text-xs text-slate-700 space-y-1.5">
          <p className="font-semibold text-purple-900">
            ¿Cómo obtener 100 búsquedas gratis al día en Google?
          </p>
          <ol className="list-decimal list-inside space-y-1">
            <li>
              Habilita <strong>Custom Search API</strong> en Google Cloud Console y copia tu{' '}
              <code>API Key</code>.
            </li>
            <li>
              Crea un buscador en{' '}
              <a
                href="https://programmablesearchengine.google.com/"
                target="_blank"
                rel="noreferrer"
                className="text-purple-700 underline inline-flex items-center gap-0.5"
              >
                Programmable Search Engine <ExternalLink className="w-3 h-3" />
              </a>{' '}
              con <em>Búsqueda de imágenes</em> activada y copia el ID <code>cx</code>.
            </li>
            <li>
              Si lo dejas vacío, el buscador usará <strong>Wikimedia Commons</strong> gratis sin
              clave.
            </li>
          </ol>
        </div>

        <div className="space-y-3 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Google API Key</label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-purple-500"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Search Engine ID (cx)
            </label>
            <input
              type="text"
              value={cx}
              onChange={(e) => setCx(e.target.value)}
              placeholder="0123456789abcdef..."
              className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-purple-500"
            />
          </div>
        </div>

        <div className="flex gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              saveGoogleApiConfig('', '');
              setApiKey('');
              setCx('');
              setApiConfigOpen(false);
            }}
            className="px-4 py-2 rounded-full border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            Usar modo sin clave
          </button>
          <button
            type="button"
            onClick={() => {
              saveGoogleApiConfig(apiKey, cx);
              setApiConfigOpen(false);
            }}
            className="flex-1 py-2 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold cursor-pointer"
          >
            Guardar configuración
          </button>
        </div>
      </div>
    </div>
  );
};
