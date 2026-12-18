import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Frame,
  Heart,
  Leaf,
  Plus,
  SlidersHorizontal,
  Smile,
  Sparkles,
  Square,
  Star,
  Type,
} from 'lucide-react';
import { QUICK_LEFT_PHRASES } from '../data/catalog';
import { useVisionBoardStore } from '../store/useVisionBoardStore';
import type { ElementTool, GridPresetId } from '../types/visionBoard';

const GRID_PRESETS: Array<{ id: GridPresetId; label: string; rows: number; cols: number }> = [
  { id: '2x2', label: '2 × 2', rows: 2, cols: 2 },
  { id: '3x3', label: '3 × 3', rows: 3, cols: 3 },
  { id: '4x4', label: '4 × 4', rows: 4, cols: 3 },
  { id: '4x6', label: '4 × 6', rows: 4, cols: 4 },
  { id: '5x5', label: '5 × 5', rows: 5, cols: 4 },
];

const ELEMENT_TOOLS: Array<{ id: ElementTool; label: string; icon: React.ReactNode }> = [
  { id: 'text', label: 'Texto', icon: <Type className="w-5 h-5" /> },
  { id: 'sticker', label: 'Stickers', icon: <Smile className="w-5 h-5" /> },
  { id: 'shape', label: 'Formas', icon: <Square className="w-5 h-5" /> },
  { id: 'frame', label: 'Marcos', icon: <Frame className="w-5 h-5" /> },
  { id: 'icon', label: 'Iconos', icon: <Heart className="w-5 h-5" /> },
  { id: 'arrow', label: 'Flechas', icon: <ArrowUpRight className="w-5 h-5" /> },
];

export const LeftSidebar: React.FC = () => {
  const {
    doc,
    setGridPreset,
    updateGridStyle,
    addOverlay,
    selectColor,
    addPaletteColor,
    setPhrasesModalOpen,
  } = useVisionBoardStore();

  const [showCustomGrid, setShowCustomGrid] = useState(false);
  const [customRows, setCustomRows] = useState(doc.grid.rows);
  const [customCols, setCustomCols] = useState(doc.grid.cols);
  const [openTool, setOpenTool] = useState<ElementTool | null>(null);
  const [customColor, setCustomColor] = useState('#A855F7');
  const [showColorInput, setShowColorInput] = useState(false);

  const handleAddElement = (tool: ElementTool) => {
    setOpenTool((prev) => (prev === tool ? null : tool));
  };

  const renderPhraseIcon = (icon: string) => {
    switch (icon) {
      case 'sparkles':
        return <Sparkles className="w-3.5 h-3.5 text-purple-600 shrink-0" />;
      case 'leaf':
        return <Leaf className="w-3.5 h-3.5 text-emerald-600 shrink-0" />;
      case 'star':
        return <Star className="w-3.5 h-3.5 text-amber-500 shrink-0" />;
      default:
        return <Heart className="w-3.5 h-3.5 text-rose-500 shrink-0" />;
    }
  };

  return (
    <aside className="w-full lg:w-[270px] xl:w-[290px] shrink-0 bg-white/90 border-r border-purple-100/80 p-4 overflow-y-auto studio-scroll space-y-5">
      {/* Studio Heading */}
      <div className="relative pt-1">
        <h2 className="text-2xl font-extrabold leading-tight text-[#0D7A5F]">
          Crea tu
          <br />
          Vision Board
        </h2>
        <div className="absolute right-2 top-2 flex flex-col gap-1 opacity-70">
          <span className="w-4 h-0.5 bg-purple-400 rotate-[-20deg] rounded-full" />
          <span className="w-5 h-0.5 bg-emerald-400 rotate-[5deg] rounded-full" />
          <span className="w-4 h-0.5 bg-rose-400 rotate-[25deg] rounded-full" />
        </div>
      </div>

      {/* Step 1: Elige tu cuadrícula */}
      <section className="space-y-2.5">
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-purple-600 text-white text-xs font-bold flex items-center justify-center">
            1
          </span>
          <h3 className="text-sm font-bold text-slate-800">Elige tu cuadrícula</h3>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {GRID_PRESETS.map((preset) => {
            const active = doc.grid.presetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setShowCustomGrid(false);
                  setGridPreset(preset.id, preset.rows, preset.cols);
                }}
                className={`relative flex flex-col items-center justify-center p-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'border-purple-500 bg-purple-50/90 text-purple-800 shadow-xs'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-purple-300'
                }`}
              >
                {active && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-purple-600 text-white flex items-center justify-center">
                    <Check className="w-2.5 h-2.5" />
                  </span>
                )}
                {/* Mini grid preview */}
                <div
                  className="grid gap-0.5 w-7 h-7 mb-1"
                  style={{
                    gridTemplateColumns: `repeat(${Math.min(preset.cols, 4)}, 1fr)`,
                    gridTemplateRows: `repeat(${Math.min(preset.rows, 4)}, 1fr)`,
                  }}
                >
                  {Array.from({
                    length: Math.min(preset.cols, 4) * Math.min(preset.rows, 4),
                  }).map((_, i) => (
                    <span
                      key={i}
                      className={`rounded-[1px] border ${
                        active
                          ? 'border-purple-400 bg-purple-200/60'
                          : 'border-slate-300 bg-slate-50'
                      }`}
                    />
                  ))}
                </div>
                <span>{preset.label}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setShowCustomGrid((v) => !v)}
            className={`flex flex-col items-center justify-center p-2 rounded-xl border text-[11px] font-semibold transition-all cursor-pointer ${
              doc.grid.presetId === 'custom' || showCustomGrid
                ? 'border-purple-500 bg-purple-50 text-purple-800'
                : 'border-slate-200 bg-white text-slate-600 hover:border-purple-300'
            }`}
          >
            <SlidersHorizontal className="w-5 h-5 mb-1 text-slate-600" />
            <span>Personalizar</span>
          </button>
        </div>

        {showCustomGrid && (
          <div className="p-3 rounded-xl bg-purple-50/70 border border-purple-200 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-medium text-slate-700">Filas: {customRows}</span>
              <input
                type="range"
                min={2}
                max={6}
                value={customRows}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setCustomRows(val);
                  setGridPreset('custom', val, customCols);
                }}
                className="w-24 accent-purple-600"
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="font-medium text-slate-700">Columnas: {customCols}</span>
              <input
                type="range"
                min={2}
                max={5}
                value={customCols}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setCustomCols(val);
                  setGridPreset('custom', customRows, val);
                }}
                className="w-24 accent-purple-600"
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="font-medium text-slate-700">Espacio: {doc.grid.gap}px</span>
              <input
                type="range"
                min={0}
                max={16}
                value={doc.grid.gap}
                onChange={(e) => updateGridStyle(Number(e.target.value), doc.grid.borderRadius)}
                className="w-24 accent-purple-600"
              />
            </div>
          </div>
        )}
      </section>

      {/* Step 2: Agrega elementos */}
      <section className="space-y-2.5">
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-purple-600 text-white text-xs font-bold flex items-center justify-center">
            2
          </span>
          <h3 className="text-sm font-bold text-slate-800">Agrega elementos</h3>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {ELEMENT_TOOLS.map((tool) => (
            <button
              key={tool.id}
              type="button"
              onClick={() => handleAddElement(tool.id)}
              className={`flex flex-col items-center justify-center gap-1 py-2.5 px-1 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                openTool === tool.id
                  ? 'border-purple-500 bg-purple-50 text-purple-800'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-purple-300 hover:bg-purple-50/40'
              }`}
            >
              {tool.icon}
              <span>{tool.label}</span>
            </button>
          ))}
        </div>

        {/* Sub-drawer for selected element tool */}
        {openTool && (
          <div className="p-2.5 rounded-xl bg-purple-50/70 border border-purple-200 space-y-2 text-xs">
            {openTool === 'text' && (
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    addOverlay({
                      type: 'text',
                      x: 30,
                      y: 40,
                      width: 40,
                      height: 10,
                      rotation: 0,
                      content: 'Mi Meta 2027',
                      style: {
                        color: doc.activeColor,
                        fontFamily: 'serif',
                        fontSize: 22,
                      },
                    })
                  }
                  className="p-2 bg-white rounded-lg border border-purple-200 font-serif-display font-bold hover:bg-purple-100/50 cursor-pointer"
                >
                  Título Serif
                </button>
                <button
                  type="button"
                  onClick={() =>
                    addOverlay({
                      type: 'text',
                      x: 30,
                      y: 45,
                      width: 40,
                      height: 10,
                      rotation: -2,
                      content: 'Creo en mí',
                      style: {
                        color: doc.activeColor,
                        fontFamily: 'hand',
                        fontSize: 26,
                      },
                    })
                  }
                  className="p-2 bg-white rounded-lg border border-purple-200 font-handwriting text-base hover:bg-purple-100/50 cursor-pointer"
                >
                  Manuscrita
                </button>
              </div>
            )}

            {openTool === 'frame' && (
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    addOverlay({
                      type: 'frame',
                      x: 30,
                      y: 35,
                      width: 38,
                      height: 22,
                      rotation: -1,
                      content: '2027',
                      subContent: 'Mi mejor versión',
                      style: {
                        color: '#1E293B',
                        backgroundColor: '#FAF0E6',
                        fontFamily: 'serif',
                        fontSize: 30,
                        frameVariant: 'taped-note',
                        tapeColor: '#E5C8A8',
                      },
                    })
                  }
                  className="p-2 bg-white rounded-lg border border-purple-200 font-medium hover:bg-purple-100/50 cursor-pointer"
                >
                  Nota con cinta
                </button>
                <button
                  type="button"
                  onClick={() =>
                    addOverlay({
                      type: 'frame',
                      x: 32,
                      y: 55,
                      width: 36,
                      height: 18,
                      rotation: 1,
                      content: 'Sueño cumplido',
                      style: {
                        color: '#FFFFFF',
                        backgroundColor: '#C57D82',
                        fontFamily: 'serif',
                        fontSize: 16,
                        frameVariant: 'torn-paper',
                      },
                    })
                  }
                  className="p-2 bg-white rounded-lg border border-purple-200 font-medium hover:bg-purple-100/50 cursor-pointer"
                >
                  Papel rasgado
                </button>
              </div>
            )}

            {openTool === 'sticker' && (
              <div className="flex flex-wrap gap-1.5">
                {['✨', '🌸', '🦋', '💫', '🌿', '🏆', '✈️', '💖'].map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() =>
                      addOverlay({
                        type: 'sticker',
                        x: 42,
                        y: 42,
                        width: 12,
                        height: 12,
                        rotation: 0,
                        content: emoji,
                        style: { fontSize: 34 },
                      })
                    }
                    className="w-8 h-8 rounded-lg bg-white border border-purple-200 text-lg flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            )}

            {openTool === 'icon' && (
              <div className="flex flex-wrap gap-1.5">
                {[
                  { key: 'heart-doodle', label: '♡ Corazón' },
                  { key: 'spark-doodle', label: '✦ Destello' },
                  { key: 'star-doodle', label: '☆ Estrella' },
                ].map((ic) => (
                  <button
                    key={ic.key}
                    type="button"
                    onClick={() =>
                      addOverlay({
                        type: 'icon',
                        x: 42,
                        y: 42,
                        width: 10,
                        height: 10,
                        rotation: 0,
                        content: ic.key,
                        style: { color: doc.activeColor },
                      })
                    }
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-purple-200 font-medium hover:bg-purple-100/50 cursor-pointer"
                  >
                    {ic.label}
                  </button>
                ))}
              </div>
            )}

            {openTool === 'shape' && (
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    addOverlay({
                      type: 'shape',
                      x: 35,
                      y: 40,
                      width: 28,
                      height: 12,
                      rotation: 0,
                      content: 'pill',
                      style: { backgroundColor: doc.activeColor },
                    })
                  }
                  className="p-2 bg-white rounded-lg border border-purple-200 font-medium hover:bg-purple-100/50 cursor-pointer"
                >
                  Píldora pastel
                </button>
                <button
                  type="button"
                  onClick={() =>
                    addOverlay({
                      type: 'shape',
                      x: 40,
                      y: 40,
                      width: 16,
                      height: 16,
                      rotation: 0,
                      content: 'circle',
                      style: { backgroundColor: doc.activeColor },
                    })
                  }
                  className="p-2 bg-white rounded-lg border border-purple-200 font-medium hover:bg-purple-100/50 cursor-pointer"
                >
                  Círculo suave
                </button>
              </div>
            )}

            {openTool === 'arrow' && (
              <button
                type="button"
                onClick={() =>
                  addOverlay({
                    type: 'arrow',
                    x: 42,
                    y: 42,
                    width: 12,
                    height: 10,
                    rotation: 0,
                    content: 'curved-arrow',
                    style: { color: doc.activeColor },
                  })
                }
                className="w-full p-2 bg-white rounded-lg border border-purple-200 font-medium hover:bg-purple-100/50 cursor-pointer"
              >
                + Añadir flecha curva
              </button>
            )}
          </div>
        )}
      </section>

      {/* Step 3: Paleta de colores */}
      <section className="space-y-2.5">
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-purple-600 text-white text-xs font-bold flex items-center justify-center">
            3
          </span>
          <h3 className="text-sm font-bold text-slate-800">Paleta de colores</h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {doc.palette.map((hex) => {
            const active = doc.activeColor.toLowerCase() === hex.toLowerCase();
            return (
              <button
                key={hex}
                type="button"
                onClick={() => selectColor(hex)}
                title={hex}
                className={`w-7 h-7 rounded-full border-2 transition-transform cursor-pointer ${
                  active
                    ? 'border-purple-600 scale-110 ring-2 ring-purple-200'
                    : 'border-white shadow-xs hover:scale-105'
                }`}
                style={{ backgroundColor: hex }}
              />
            );
          })}
          <button
            type="button"
            onClick={() => setShowColorInput((v) => !v)}
            title="Añadir color personalizado"
            className="w-7 h-7 rounded-full border border-slate-300 bg-white text-slate-600 hover:border-purple-400 flex items-center justify-center cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {showColorInput && (
          <div className="flex items-center gap-2 pt-1">
            <input
              type="color"
              value={customColor}
              onChange={(e) => setCustomColor(e.target.value)}
              className="w-8 h-7 rounded cursor-pointer border-0 bg-transparent"
            />
            <button
              type="button"
              onClick={() => {
                addPaletteColor(customColor);
                setShowColorInput(false);
              }}
              className="px-2.5 py-1 rounded-lg bg-purple-600 text-white text-xs font-semibold hover:bg-purple-700 cursor-pointer"
            >
              Agregar
            </button>
          </div>
        )}
      </section>

      {/* Step 4: Frases inspiradoras */}
      <section className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-purple-600 text-white text-xs font-bold flex items-center justify-center">
            4
          </span>
          <h3 className="text-sm font-bold text-slate-800">Frases inspiradoras</h3>
        </div>

        <div className="space-y-1.5">
          {QUICK_LEFT_PHRASES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() =>
                addOverlay({
                  type: 'phrase',
                  x: 24,
                  y: 44,
                  width: 52,
                  height: 10,
                  rotation: 0,
                  content: p.text,
                  style: {
                    color: '#1E293B',
                    backgroundColor: p.bgColor,
                    fontFamily: 'hand',
                    fontSize: 20,
                    frameVariant: 'brush-strip',
                  },
                })
              }
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50/90 hover:bg-purple-50 border border-slate-100 hover:border-purple-200 text-left text-xs font-medium text-slate-700 transition-colors cursor-pointer"
            >
              {renderPhraseIcon(p.icon)}
              <span className="leading-snug">{p.text}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setPhrasesModalOpen(true)}
          className="w-full py-2 rounded-full border border-slate-200 bg-white hover:bg-purple-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
        >
          Ver más frases →
        </button>
      </section>
    </aside>
  );
};
