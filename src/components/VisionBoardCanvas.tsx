import React, { useRef, useState } from 'react';
import {
  Grid,
  Maximize2,
  Minus,
  Plus,
  Redo2,
  Trash2,
  Undo2,
  Upload,
} from 'lucide-react';
import { useVisionBoardStore } from '../store/useVisionBoardStore';
import type { OverlayItem } from '../types/visionBoard';

interface VisionBoardCanvasProps {
  exportRef: React.RefObject<HTMLDivElement | null>;
}

export const VisionBoardCanvas: React.FC<VisionBoardCanvasProps> = ({ exportRef }) => {
  const {
    doc,
    history,
    future,
    selectedCellId,
    selectedOverlayId,
    zoom,
    showGridGuides,
    setSelectedCellId,
    setSelectedOverlayId,
    setZoom,
    toggleGridGuides,
    undo,
    redo,
    updateHeader,
    setCellImage,
    clearCell,
    swapCells,
    updateOverlay,
    removeOverlay,
  } = useVisionBoardStore();

  const boardBoxRef = useRef<HTMLDivElement>(null);
  const [editingHeader, setEditingHeader] = useState(false);
  const [editingOverlayId, setEditingOverlayId] = useState<string | null>(null);
  const [dragOverCellId, setDragOverCellId] = useState<string | null>(null);
  const [boardRatio, setBoardRatio] = useState<'portrait' | 'square' | 'landscape'>('landscape');

  const handleCellDrop = (e: React.DragEvent, targetCellId: string) => {
    e.preventDefault();
    setDragOverCellId(null);

    const extImageRaw = e.dataTransfer.getData('application/x-vision-image');
    if (extImageRaw) {
      try {
        const parsed = JSON.parse(extImageRaw) as { url: string; alt?: string };
        if (parsed.url) setCellImage(targetCellId, parsed.url, parsed.alt);
        return;
      } catch {
        // Ignore parse error
      }
    }

    const fromCellId = e.dataTransfer.getData('application/x-vision-cell');
    if (fromCellId) {
      swapCells(fromCellId, targetCellId);
      return;
    }

    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setCellImage(targetCellId, reader.result, file.name);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleOverlayPointerDown = (
    e: React.PointerEvent,
    overlay: OverlayItem,
    mode: 'move' | 'resize'
  ) => {
    e.stopPropagation();
    setSelectedOverlayId(overlay.id);
    if (editingOverlayId === overlay.id) return;

    const container = boardBoxRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const startX = e.clientX;
    const startY = e.clientY;
    const origX = overlay.x;
    const origY = overlay.y;
    const origW = overlay.width;
    const origH = overlay.height;

    const onMove = (ev: PointerEvent) => {
      const dxPct = ((ev.clientX - startX) / rect.width) * 100;
      const dyPct = ((ev.clientY - startY) / rect.height) * 100;
      if (mode === 'move') {
        updateOverlay(
          overlay.id,
          {
            x: Math.max(-10, Math.min(95, origX + dxPct)),
            y: Math.max(-10, Math.min(95, origY + dyPct)),
          },
          false
        );
      } else {
        updateOverlay(
          overlay.id,
          {
            width: Math.max(8, Math.min(95, origW + dxPct)),
            height: Math.max(6, Math.min(90, origH + dyPct)),
          },
          false
        );
      }
    };

    const onUp = (ev: PointerEvent) => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      const dxPct = ((ev.clientX - startX) / rect.width) * 100;
      const dyPct = ((ev.clientY - startY) / rect.height) * 100;
      if (Math.abs(dxPct) > 0.2 || Math.abs(dyPct) > 0.2) {
        if (mode === 'move') {
          updateOverlay(
            overlay.id,
            {
              x: Math.max(-10, Math.min(95, origX + dxPct)),
              y: Math.max(-10, Math.min(95, origY + dyPct)),
            },
            true
          );
        } else {
          updateOverlay(
            overlay.id,
            {
              width: Math.max(8, Math.min(95, origW + dxPct)),
              height: Math.max(6, Math.min(90, origH + dyPct)),
            },
            true
          );
        }
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const renderOverlayContent = (ov: OverlayItem) => {
    const isEditing = editingOverlayId === ov.id;
    const fontClass =
      ov.style.fontFamily === 'serif'
        ? 'font-serif-display'
        : ov.style.fontFamily === 'hand'
        ? 'font-handwriting'
        : '';

    if (ov.type === 'icon') {
      if (ov.content === 'heart-doodle') {
        return (
          <svg viewBox="0 0 40 40" className="w-full h-full drop-shadow-xs">
            <path
              d="M20 33 C11 26 6 20 6 13.5 C6 9.5 9.2 6.5 13 6.5 C16 6.5 18.5 8.2 20 10.8 C21.5 8.2 24 6.5 27 6.5 C30.8 6.5 34 9.5 34 13.5 C34 20 29 26 20 33 Z"
              fill="none"
              stroke={ov.style.color || '#1E293B'}
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      }
      if (ov.content === 'spark-doodle') {
        return (
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <path
              d="M20 4 L23 17 L36 20 L23 23 L20 36 L17 23 L4 20 L17 17 Z"
              fill="none"
              stroke={ov.style.color || '#7C3AED'}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </svg>
        );
      }
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full">
          <path
            d="M20 5 L24 15 L35 15 L26 22 L29 33 L20 26 L11 33 L14 22 L5 15 L16 15 Z"
            fill="none"
            stroke={ov.style.color || '#F59E0B'}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    }

    if (ov.type === 'arrow') {
      return (
        <svg viewBox="0 0 48 36" className="w-full h-full">
          <path
            d="M6 28 Q 22 6 40 14 M33 8 L41 14 L34 21"
            fill="none"
            stroke={ov.style.color || '#1E293B'}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    }

    if (ov.type === 'sticker') {
      return (
        <div
          className="w-full h-full flex items-center justify-center select-none"
          style={{ fontSize: ov.style.fontSize || 34 }}
        >
          {ov.content}
        </div>
      );
    }

    if (ov.type === 'shape') {
      return (
        <div
          className={`w-full h-full opacity-90 ${
            ov.content === 'circle' ? 'rounded-full' : 'rounded-full'
          }`}
          style={{ backgroundColor: ov.style.backgroundColor || '#C7A8E8' }}
        />
      );
    }

    if (ov.type === 'frame') {
      const isTaped = ov.style.frameVariant === 'taped-note';
      return (
        <div className="relative w-full h-full">
          {isTaped && (
            <div
              className="absolute -top-2.5 left-6 w-12 h-4 rotate-[-6deg] opacity-90 shadow-xs z-20"
              style={{ backgroundColor: ov.style.tapeColor || '#E5C8A8' }}
            />
          )}
          <div
            className="w-full h-full torn-paper shadow-md flex flex-col items-center justify-center px-3 py-2 text-center"
            style={{
              backgroundColor: ov.style.backgroundColor || '#FAF0E6',
              color: ov.style.color || '#1E293B',
            }}
          >
            {isEditing ? (
              <div className="w-full space-y-1">
                <input
                  autoFocus
                  value={ov.content}
                  onChange={(e) => updateOverlay(ov.id, { content: e.target.value }, false)}
                  onBlur={() => setEditingOverlayId(null)}
                  className="w-full text-center bg-white/60 rounded px-1 font-bold outline-none"
                />
                {ov.subContent !== undefined && (
                  <input
                    value={ov.subContent}
                    onChange={(e) => updateOverlay(ov.id, { subContent: e.target.value }, false)}
                    className="w-full text-center bg-white/60 rounded px-1 text-sm outline-none"
                  />
                )}
              </div>
            ) : (
              <>
                <div
                  className={`${fontClass} font-bold leading-tight`}
                  style={{ fontSize: ov.style.fontSize || 24 }}
                >
                  {ov.content}
                </div>
                {ov.subContent && (
                  <div className="font-handwriting text-lg sm:text-xl mt-0.5 underline decoration-slate-800/40 underline-offset-4">
                    {ov.subContent}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      );
    }

    if (ov.type === 'phrase') {
      return (
        <div
          className={`w-full h-full rounded-full px-4 py-1.5 shadow-sm flex items-center justify-center text-center ${fontClass}`}
          style={{
            backgroundColor: ov.style.backgroundColor || '#EAE2F8',
            color: ov.style.color || '#1E293B',
            fontSize: ov.style.fontSize || 20,
          }}
        >
          {isEditing ? (
            <input
              autoFocus
              value={ov.content}
              onChange={(e) => updateOverlay(ov.id, { content: e.target.value }, false)}
              onBlur={() => setEditingOverlayId(null)}
              className="w-full text-center bg-white/70 rounded px-2 outline-none"
            />
          ) : (
            <span className="leading-tight font-medium">{ov.content}</span>
          )}
        </div>
      );
    }

    // Default: text
    return (
      <div
        className={`w-full h-full flex items-center justify-center text-center ${fontClass}`}
        style={{
          color: ov.style.color || '#1E293B',
          fontSize: ov.style.fontSize || 22,
        }}
      >
        {isEditing ? (
          <input
            autoFocus
            value={ov.content}
            onChange={(e) => updateOverlay(ov.id, { content: e.target.value }, false)}
            onBlur={() => setEditingOverlayId(null)}
            className="w-full text-center bg-white/80 rounded px-2 outline-none"
          />
        ) : (
          <span className="font-bold leading-tight drop-shadow-xs">{ov.content}</span>
        )}
      </div>
    );
  };

  return (
    <main
      className="flex-1 flex flex-col items-center justify-between py-3 px-4 sm:px-6 overflow-y-auto studio-scroll relative"
      onClick={() => {
        setSelectedCellId(null);
        setSelectedOverlayId(null);
      }}
    >
      {/* Scaled Exportable Area */}
      <div
        className="w-full flex-1 flex flex-col items-center justify-center transition-transform duration-150 origin-center"
        style={{ transform: `scale(${zoom / 100})` }}
      >
        <div
          ref={exportRef}
          className={`w-full flex flex-col items-center bg-[#FAF8FC] px-4 py-2 rounded-2xl ${
            boardRatio === 'portrait'
              ? 'max-w-[540px]'
              : boardRatio === 'square'
              ? 'max-w-[650px]'
              : 'max-w-[860px]'
          }`}
        >
          {/* Board Title & Subtitle */}
          <div
            className="text-center mb-3 relative select-none"
            onClick={(e) => {
              e.stopPropagation();
              setEditingHeader(true);
            }}
          >
            {editingHeader ? (
              <div className="flex flex-col items-center gap-1.5 bg-white p-2.5 rounded-xl border border-purple-300 shadow-sm">
                <div className="flex gap-1.5">
                  <input
                    value={doc.title}
                    onChange={(e) => updateHeader({ title: e.target.value })}
                    className="px-2 py-1 text-sm font-bold border border-slate-200 rounded-lg w-44 text-center"
                    placeholder="Título"
                  />
                  <input
                    value={doc.titleHighlight}
                    onChange={(e) => updateHeader({ titleHighlight: e.target.value })}
                    className="px-2 py-1 text-sm font-bold border border-purple-200 rounded-lg w-20 text-center text-purple-700"
                    placeholder="Año"
                  />
                </div>
                <input
                  value={doc.subtitle}
                  onChange={(e) => updateHeader({ subtitle: e.target.value })}
                  className="px-2 py-1 text-xs border border-slate-200 rounded-lg w-64 text-center"
                  placeholder="Subtítulo"
                />
                <button
                  type="button"
                  onClick={() => setEditingHeader(false)}
                  className="px-3 py-0.5 rounded-full bg-purple-600 text-white text-xs font-semibold cursor-pointer"
                >
                  Listo
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-center gap-2">
                  {/* Left spark lines */}
                  <span className="hidden sm:inline-flex flex-col gap-1 mr-1">
                    <span className="w-3 h-0.5 bg-slate-700 rotate-[20deg] rounded-full" />
                    <span className="w-4 h-0.5 bg-slate-700 rounded-full" />
                    <span className="w-3 h-0.5 bg-slate-700 rotate-[-20deg] rounded-full" />
                  </span>
                  <h1 className="font-handwriting text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight cursor-pointer hover:opacity-85">
                    {doc.title}{' '}
                    <span className="relative inline-block px-2.5 py-0.5 text-purple-950 z-10">
                      <span
                        className="absolute inset-0 bg-purple-300/80 -rotate-1 rounded-lg -z-10"
                        aria-hidden="true"
                      />
                      {doc.titleHighlight}
                    </span>
                  </h1>
                  {/* Right heart doodle */}
                  <svg viewBox="0 0 28 28" className="w-6 h-6 text-purple-700 shrink-0">
                    <path
                      d="M14 23 C8 18 4 14 4 9.5 C4 6.5 6.3 4.5 9 4.5 C11 4.5 12.8 5.8 14 7.5 C15.2 5.8 17 4.5 19 4.5 C21.7 4.5 24 6.5 24 9.5 C24 14 20 18 14 23 Z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    />
                  </svg>
                </div>

                <div className="inline-block mt-1 px-4 py-0.5 rounded-full bg-[#BCEAE0] text-slate-800 text-xs sm:text-sm font-semibold tracking-wide cursor-pointer hover:brightness-95">
                  {doc.subtitle}
                </div>
              </>
            )}
          </div>

          {/* Main White Board Card */}
          <div
            ref={boardBoxRef}
            className={`relative w-full bg-white rounded-2xl shadow-[0_10px_35px_rgba(30,41,59,0.09)] p-2.5 border border-slate-100 overflow-hidden ${
              boardRatio === 'portrait'
                ? 'aspect-[4/5]'
                : boardRatio === 'square'
                ? 'aspect-square'
                : 'aspect-[4/3]'
            }`}
          >
            {/* Grid Cells */}
            <div
              className="w-full h-full grid"
              style={{
                gridTemplateColumns: `repeat(${doc.grid.cols}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${doc.grid.rows}, minmax(0, 1fr))`,
                gap: `${doc.grid.gap}px`,
              }}
            >
              {doc.cells.map((cell, idx) => {
                const isSelected = selectedCellId === cell.id;
                const isDragOver = dragOverCellId === cell.id;
                return (
                  <div
                    key={cell.id}
                    draggable={Boolean(cell.imageUrl)}
                    onDragStart={(e) => {
                      e.dataTransfer.setData('application/x-vision-cell', cell.id);
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragOverCellId(cell.id);
                    }}
                    onDragLeave={() => setDragOverCellId(null)}
                    onDrop={(e) => handleCellDrop(e, cell.id)}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCellId(cell.id);
                    }}
                    style={{ borderRadius: `${doc.grid.borderRadius}px` }}
                    className={`relative overflow-hidden group transition-all cursor-pointer ${
                      cell.imageUrl ? 'bg-slate-100' : 'bg-slate-50 border border-dashed border-slate-200'
                    } ${isSelected ? 'ring-2 ring-purple-600 ring-offset-1' : ''} ${
                      isDragOver ? 'ring-2 ring-emerald-500 scale-[0.98]' : ''
                    } ${showGridGuides && cell.imageUrl ? 'ring-1 ring-purple-300/70' : ''}`}
                  >
                    {cell.imageUrl ? (
                      <>
                        <img
                          src={cell.imageUrl}
                          alt={cell.imageAlt || `Celda ${idx + 1}`}
                          crossOrigin="anonymous"
                          className="w-full h-full object-cover select-none"
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            clearCell(cell.id);
                          }}
                          title="Quitar imagen"
                          className="no-export absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/55 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center hover:bg-rose-600 transition-opacity cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </>
                    ) : (
                      <label className="w-full h-full flex flex-col items-center justify-center text-slate-400 hover:text-purple-600 cursor-pointer p-2 text-center">
                        <Upload className="w-4 h-4 mb-1" />
                        <span className="text-[10px] font-medium leading-tight">
                          Soltar o subir
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const reader = new FileReader();
                            reader.onload = () => {
                              if (typeof reader.result === 'string') {
                                setCellImage(cell.id, reader.result, file.name);
                              }
                            };
                            reader.readAsDataURL(file);
                          }}
                        />
                      </label>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Freeform Overlay Layer */}
            {doc.overlays.map((ov) => {
              const isSelected = selectedOverlayId === ov.id;
              return (
                <div
                  key={ov.id}
                  onPointerDown={(e) => handleOverlayPointerDown(e, ov, 'move')}
                  onDoubleClick={(e) => {
                    e.stopPropagation();
                    if (ov.type === 'text' || ov.type === 'frame' || ov.type === 'phrase') {
                      setEditingOverlayId(ov.id);
                    }
                  }}
                  style={{
                    left: `${ov.x}%`,
                    top: `${ov.y}%`,
                    width: `${ov.width}%`,
                    height: `${ov.height}%`,
                    zIndex: ov.zIndex,
                    transform: `rotate(${ov.rotation}deg)`,
                  }}
                  className={`absolute cursor-move select-none ${
                    isSelected ? 'ring-2 ring-purple-600 ring-dashed rounded-md' : ''
                  }`}
                >
                  {renderOverlayContent(ov)}

                  {isSelected && (
                    <>
                      <button
                        type="button"
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation();
                          removeOverlay(ov.id);
                        }}
                        title="Eliminar elemento"
                        className="no-export absolute -top-2.5 -right-2.5 w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center shadow cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                      <div
                        onPointerDown={(e) => handleOverlayPointerDown(e, ov, 'resize')}
                        title="Redimensionar"
                        className="no-export absolute -bottom-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-purple-600 border-2 border-white shadow cursor-nwse-resize"
                      />
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Floating Canvas Toolbar */}
      <div
        className="mt-4 flex items-center gap-2.5 z-20"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center bg-white rounded-full border border-slate-200 shadow-sm px-1.5 py-1 gap-0.5">
          <button
            type="button"
            disabled={history.length === 0}
            onClick={undo}
            title="Deshacer (Ctrl+Z)"
            className="p-1.5 rounded-full text-slate-600 hover:bg-purple-50 hover:text-purple-700 disabled:opacity-35 cursor-pointer"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={future.length === 0}
            onClick={redo}
            title="Rehacer"
            className="p-1.5 rounded-full text-slate-600 hover:bg-purple-50 hover:text-purple-700 disabled:opacity-35 cursor-pointer"
          >
            <Redo2 className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center bg-white rounded-full border border-slate-200 shadow-sm px-2 py-1 gap-2 text-xs font-semibold text-slate-700">
          <button
            type="button"
            onClick={() => setZoom(zoom - 10)}
            className="p-1 rounded-full hover:bg-purple-50 cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="w-10 text-center">{zoom}%</span>
          <button
            type="button"
            onClick={() => setZoom(zoom + 10)}
            className="p-1 rounded-full hover:bg-purple-50 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={toggleGridGuides}
          title="Mostrar guías de cuadrícula"
          className={`p-2 rounded-full border shadow-sm cursor-pointer ${
            showGridGuides
              ? 'bg-purple-100 border-purple-300 text-purple-700'
              : 'bg-white border-slate-200 text-slate-600 hover:bg-purple-50'
          }`}
        >
          <Grid className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => setZoom(zoom === 100 ? 115 : 100)}
          title="Ajustar vista"
          className="p-2 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-purple-50 shadow-sm cursor-pointer"
        >
          <Maximize2 className="w-4 h-4" />
        </button>

        <div className="hidden sm:flex items-center bg-white rounded-full border border-slate-200 shadow-sm p-0.5 text-[11px] font-semibold">
          {([
            { id: 'landscape', label: 'Amplio' },
            { id: 'square', label: '1:1' },
            { id: 'portrait', label: '4:5' },
          ] as const).map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setBoardRatio(r.id)}
              className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                boardRatio === r.id
                  ? 'bg-purple-600 text-white'
                  : 'text-slate-600 hover:bg-purple-50'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
};
