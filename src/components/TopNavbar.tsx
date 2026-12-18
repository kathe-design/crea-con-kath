import React from 'react';
import {
  Download,
  FolderOpen,
  Home,
  LayoutGrid,
  Sparkles,
  User,
} from 'lucide-react';
import { useVisionBoardStore } from '../store/useVisionBoardStore';
import type { NavTab } from '../types/visionBoard';

const NAV_ITEMS: Array<{ id: NavTab; label: string; icon: React.ReactNode }> = [
  { id: 'board', label: 'Vision Board', icon: <Home className="w-4 h-4" /> },
  { id: 'templates', label: 'Plantillas', icon: <LayoutGrid className="w-4 h-4" /> },
  { id: 'inspiration', label: 'Inspiración', icon: <Sparkles className="w-4 h-4" /> },
  { id: 'designs', label: 'Mis diseños', icon: <FolderOpen className="w-4 h-4" /> },
];

export const TopNavbar: React.FC = () => {
  const { activeTab, setActiveTab, setExportOpen, setApiConfigOpen } = useVisionBoardStore();

  return (
    <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur border-b border-purple-100/80 px-4 lg:px-6 flex items-center justify-between gap-4 shadow-[0_1px_12px_rgba(124,58,237,0.04)]">
      {/* Brand: Crea con Kath (Brand Board oficial: Caprasimo, #472D1F, #F08A94, #FFFFFF) */}
      <button
        type="button"
        onClick={() => setActiveTab('board')}
        className="flex items-center gap-2 group focus:outline-none cursor-pointer"
        title="Crea con Kath"
      >
        <svg
          viewBox="0 0 210 56"
          className="h-11 w-auto shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
          role="img"
          aria-label="Crea con Kath"
        >
          {/* 4-point sparkles (#F08A94) */}
          <path
            d="M18 10 L19.8 14.2 L24 16 L19.8 17.8 L18 22 L16.2 17.8 L12 16 L16.2 14.2 Z"
            fill="#F08A94"
            className="animate-twinkle origin-center"
          />
          <path
            d="M168 6 L169.4 9.2 L172.6 10.6 L169.4 12 L168 15.2 L166.6 12 L163.4 10.6 L166.6 9.2 Z"
            fill="#F08A94"
            className="animate-twinkle origin-center"
          />

          {/* 3 radiating rays left of Kath */}
          <g stroke="#F08A94" strokeWidth="2" strokeLinecap="round">
            <line x1="8" y1="31" x2="15" y2="33" />
            <line x1="6" y1="38" x2="14" y2="38" />
            <line x1="9" y1="45" x2="16" y2="42" />
          </g>

          {/* "Crea con" in Caprasimo (#FFFFFF fill, #472D1F stroke) */}
          <text
            x="28"
            y="22"
            className="font-brand"
            fontSize="16"
            fill="#FFFFFF"
            stroke="#472D1F"
            strokeWidth="4.5"
            paintOrder="stroke fill"
            strokeLinejoin="round"
          >
            Crea con
          </text>

          {/* "Kath" in Caprasimo (#FFFFFF fill, #F08A94 stroke) */}
          <text
            x="24"
            y="43"
            className="font-brand"
            fontSize="24"
            fill="#FFFFFF"
            stroke="#F08A94"
            strokeWidth="5.5"
            paintOrder="stroke fill"
            strokeLinejoin="round"
          >
            Kath
          </text>

          {/* Pink brush stroke underline */}
          <path
            d="M24 49 Q 60 46 98 49"
            fill="none"
            stroke="#F08A94"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Hand-drawn heart (#F08A94) */}
          <path
            d="M110 38 C105 34 102 30.5 102 27.5 C102 25.3 103.8 23.8 105.8 23.8 C107.3 23.8 108.9 24.8 110 26.2 C111.1 24.8 112.7 23.8 114.2 23.8 C116.2 23.8 118 25.3 118 27.5 C118 30.5 115 34 110 38 Z"
            fill="none"
            stroke="#F08A94"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Center Tabs */}
      <nav className="hidden md:flex items-center gap-1.5 bg-slate-50/80 p-1 rounded-full border border-slate-100">
        {NAV_ITEMS.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
                active
                  ? 'bg-purple-100 text-purple-800 shadow-xs'
                  : 'text-slate-600 hover:text-purple-700 hover:bg-purple-50/60'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Right Actions */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setExportOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#0D7A5F] hover:bg-[#09624c] text-white text-sm font-semibold shadow-sm hover:shadow transition-all cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Descargar</span>
        </button>
        <button
          type="button"
          onClick={() => setApiConfigOpen(true)}
          title="Configurar Google API de Imágenes"
          className="w-9 h-9 rounded-full border border-slate-200 bg-white hover:border-purple-300 hover:bg-purple-50 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
        >
          <User className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
