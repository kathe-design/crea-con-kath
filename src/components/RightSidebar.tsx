import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Coins,
  GraduationCap,
  Heart,
  Home,
  Leaf,
  Loader2,
  Plane,
  Quote,
  Search,
  Settings2,
  Sparkles,
  Star,
  Upload,
} from 'lucide-react';
import { CURATED_IMAGES, RIGHT_PHRASES } from '../data/catalog';
import {
  hasGoogleApiConfigured,
  searchGoogleImages,
  searchWikimediaImages,
} from '../lib/imageSearch';
import { useVisionBoardStore } from '../store/useVisionBoardStore';
import type {
  ImageCategory,
  InspirationImage,
  PhraseCategory,
} from '../types/visionBoard';

const IMAGE_CATEGORIES: Array<{ id: ImageCategory; icon?: React.ReactNode }> = [
  { id: 'Todas' },
  { id: 'Viajes', icon: <Plane className="w-3.5 h-3.5" /> },
  { id: 'Estudio', icon: <GraduationCap className="w-3.5 h-3.5" /> },
  { id: 'Salud', icon: <Heart className="w-3.5 h-3.5" /> },
  { id: 'Finanzas', icon: <Coins className="w-3.5 h-3.5" /> },
  { id: 'Hogar', icon: <Home className="w-3.5 h-3.5" /> },
];

const PHRASE_CATEGORIES: PhraseCategory[] = ['Motivación', 'Estudio', 'Trabajo', 'Vida'];

export const RightSidebar: React.FC = () => {
  const { placeImageSmart, addOverlay, setPhrasesModalOpen, setApiConfigOpen } =
    useVisionBoardStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ImageCategory>('Todas');
  const [liveResults, setLiveResults] = useState<InspirationImage[] | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchSourceLabel, setSearchSourceLabel] = useState<string | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);

  const [phraseCat, setPhraseCat] = useState<PhraseCategory>('Motivación');

  const displayedImages = useMemo(() => {
    if (liveResults !== null) return liveResults;
    return CURATED_IMAGES.filter((img) => {
      const catMatch = activeCategory === 'Todas' || img.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const textMatch =
        !q ||
        img.alt.toLowerCase().includes(q) ||
        img.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [liveResults, activeCategory, searchQuery]);

  const displayedPhrases = useMemo(
    () => RIGHT_PHRASES.filter((p) => p.category === phraseCat),
    [phraseCat]
  );

  const handleLiveSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const q = searchQuery.trim();
    if (!q) {
      setLiveResults(null);
      setSearchSourceLabel(null);
      setSearchError(null);
      return;
    }

    setIsSearching(true);
    setSearchError(null);

    try {
      if (hasGoogleApiConfigured()) {
        const results = await searchGoogleImages(q);
        setLiveResults(results);
        setSearchSourceLabel('Google Imágenes (API)');
      } else {
        const results = await searchWikimediaImages(q);
        setLiveResults(results);
        setSearchSourceLabel('Búsqueda gratuita (Wikimedia)');
      }
    } catch (err) {
      setSearchError(
        err instanceof Error ? err.message : 'Error al buscar imágenes'
      );
    } finally {
      setIsSearching(false);
    }
  };

  const handleLocalUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        placeImageSmart(reader.result, file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const renderTrailingIcon = (icon: string) => {
    switch (icon) {
      case 'sparkles':
        return <Sparkles className="w-4 h-4 text-slate-700 shrink-0" />;
      case 'leaf':
        return <Leaf className="w-4 h-4 text-emerald-700 shrink-0" />;
      case 'arrow':
        return <ArrowUpRight className="w-4 h-4 text-slate-700 shrink-0" />;
      case 'star':
        return <Star className="w-4 h-4 text-amber-600 shrink-0" />;
      default:
        return <Heart className="w-4 h-4 text-slate-700 shrink-0" />;
    }
  };

  return (
    <aside className="w-full lg:w-[320px] xl:w-[350px] shrink-0 bg-white/90 border-l border-purple-100/80 p-4 overflow-y-auto studio-scroll space-y-5">
      {/* Top Panel: Imágenes de inspiración */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#0D7A5F]" />
            <h3 className="text-base font-bold text-[#0D7A5F]">Imágenes de inspiración</h3>
          </div>
          <button
            type="button"
            onClick={() => setApiConfigOpen(true)}
            title="Configurar Google Custom Search API gratuita"
            className="flex items-center gap-1 px-2 py-1 rounded-full bg-purple-50 hover:bg-purple-100 text-[11px] font-semibold text-purple-700 cursor-pointer"
          >
            <Settings2 className="w-3 h-3" />
            <span>API</span>
          </button>
        </div>

        {/* Search bar */}
        <form onSubmit={handleLiveSearch} className="relative flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (!e.target.value.trim()) {
                setLiveResults(null);
                setSearchSourceLabel(null);
                setSearchError(null);
              }
            }}
            placeholder="Buscar imágenes (viajes, estudio...)"
            className="w-full pl-9 pr-16 py-2 rounded-full border border-slate-200 bg-slate-50/70 text-xs focus:outline-none focus:border-purple-400 focus:bg-white"
          />
          <button
            type="submit"
            disabled={isSearching}
            className="absolute right-1.5 px-2.5 py-1 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-[11px] font-semibold cursor-pointer disabled:opacity-50"
          >
            {isSearching ? <Loader2 className="w-3 h-3 animate-spin" /> : 'Buscar'}
          </button>
        </form>

        {searchSourceLabel && (
          <div className="flex items-center justify-between text-[11px] text-slate-500 px-1">
            <span>Fuente: {searchSourceLabel}</span>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setLiveResults(null);
                setSearchSourceLabel(null);
              }}
              className="text-purple-600 font-semibold hover:underline cursor-pointer"
            >
              Ver galería
            </button>
          </div>
        )}

        {searchError && (
          <div className="p-2 rounded-lg bg-rose-50 border border-rose-200 text-[11px] text-rose-700">
            {searchError}
          </div>
        )}

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5">
          {IMAGE_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id && liveResults === null;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setLiveResults(null);
                  setSearchSourceLabel(null);
                  setActiveCategory(cat.id);
                }}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-purple-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-purple-50 hover:text-purple-700'
                }`}
              >
                {cat.icon}
                <span>{cat.id}</span>
              </button>
            );
          })}
          <label className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-800 hover:bg-emerald-100 cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            <span>Subir</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleLocalUpload}
            />
          </label>
        </div>

        {/* 3-Column Image Grid */}
        <div className="grid grid-cols-3 gap-2">
          {displayedImages.slice(0, 9).map((img) => (
            <button
              key={img.id}
              type="button"
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData(
                  'application/x-vision-image',
                  JSON.stringify({ url: img.url, alt: img.alt })
                );
              }}
              onClick={() => placeImageSmart(img.url, img.alt)}
              title={`${img.alt} — Clic o arrastra al tablero`}
              className="aspect-square rounded-xl overflow-hidden bg-slate-100 border border-slate-100 hover:ring-2 hover:ring-purple-500 transition-all cursor-pointer group"
            >
              <img
                src={img.thumbUrl}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
            </button>
          ))}
        </div>

        {displayedImages.length === 0 && !isSearching && (
          <p className="text-xs text-slate-500 text-center py-4">
            No se encontraron imágenes. Prueba otra palabra o configura tu Google API gratuita.
          </p>
        )}
      </section>

      <hr className="border-purple-100" />

      {/* Bottom Panel: Frases para tu Vision Board */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Quote className="w-5 h-5 text-[#0D7A5F]" />
          <h3 className="text-base font-bold text-[#0D7A5F]">Frases para tu Vision Board</h3>
        </div>

        <div className="flex items-center gap-1.5">
          {PHRASE_CATEGORIES.map((cat) => {
            const active = phraseCat === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setPhraseCat(cat)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-purple-600 text-white'
                    : 'text-slate-600 hover:bg-purple-50 hover:text-purple-700'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="space-y-2">
          {displayedPhrases.map((phrase) => (
            <button
              key={phrase.id}
              type="button"
              onClick={() =>
                addOverlay({
                  type: 'phrase',
                  x: 22,
                  y: 44,
                  width: 56,
                  height: 10,
                  rotation: 0,
                  content: phrase.text,
                  style: {
                    color: '#1E293B',
                    backgroundColor: phrase.bgColor,
                    fontFamily: 'hand',
                    fontSize: 20,
                    frameVariant: 'brush-strip',
                  },
                })
              }
              style={{ backgroundColor: phrase.bgColor }}
              className="w-full flex items-center justify-between gap-2 px-4 py-2 rounded-2xl hover:brightness-95 transition-all text-left cursor-pointer shadow-[0_1px_4px_rgba(0,0,0,0.03)]"
            >
              <span className="font-handwriting text-lg font-semibold text-slate-800 leading-tight">
                {phrase.text}
              </span>
              {renderTrailingIcon(phrase.icon)}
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
