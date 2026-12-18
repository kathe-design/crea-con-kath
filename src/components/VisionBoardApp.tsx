import React, { useEffect, useRef } from 'react';
import { LeftSidebar } from './LeftSidebar';
import { RightSidebar } from './RightSidebar';
import { TopNavbar } from './TopNavbar';
import { VisionBoardCanvas } from './VisionBoardCanvas';
import {
  ExportModal,
  GoogleApiModal,
  InspiracionView,
  MisDisenosView,
  PhrasesModal,
  PlantillasView,
} from './ViewsAndModals';
import { useVisionBoardStore } from '../store/useVisionBoardStore';

export const VisionBoardApp: React.FC = () => {
  const {
    activeTab,
    doc,
    selectedOverlayId,
    undo,
    redo,
    removeOverlay,
    loadSavedDesigns,
    saveCurrentDesign,
  } = useVisionBoardStore();

  const exportRef = useRef<HTMLDivElement>(null);

  // Load saved designs on mount
  useEffect(() => {
    void loadSavedDesigns();
  }, [loadSavedDesigns]);

  // Auto-save debounced when document changes
  useEffect(() => {
    const timer = setTimeout(() => {
      void saveCurrentDesign();
    }, 800);
    return () => clearTimeout(timer);
  }, [doc, saveCurrentDesign]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;
      if (isInput) return;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      } else if ((e.key === 'Delete' || e.key === 'Backspace') && selectedOverlayId) {
        e.preventDefault();
        removeOverlay(selectedOverlayId);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [undo, redo, removeOverlay, selectedOverlayId]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8FC] relative overflow-hidden">
      {/* Subtle botanical leaf accents in bottom corners */}
      <svg
        viewBox="0 0 120 120"
        className="pointer-events-none fixed bottom-0 left-0 w-24 h-24 text-emerald-600/20 z-0"
        aria-hidden="true"
      >
        <path d="M0 120 C20 70 60 40 100 30 C75 75 45 105 0 120 Z" fill="currentColor" />
        <path d="M0 120 C10 55 30 20 65 5 C55 55 35 90 0 120 Z" fill="currentColor" opacity="0.6" />
      </svg>
      <svg
        viewBox="0 0 120 120"
        className="pointer-events-none fixed bottom-0 right-0 w-24 h-24 text-emerald-600/20 z-0 scale-x-[-1]"
        aria-hidden="true"
      >
        <path d="M0 120 C20 70 60 40 100 30 C75 75 45 105 0 120 Z" fill="currentColor" />
        <path d="M0 120 C10 55 30 20 65 5 C55 55 35 90 0 120 Z" fill="currentColor" opacity="0.6" />
      </svg>

      <TopNavbar />

      {activeTab === 'board' && (
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative z-10 lg:h-[calc(100vh-4rem)]">
          <LeftSidebar />
          <VisionBoardCanvas exportRef={exportRef} />
          <RightSidebar />
        </div>
      )}

      {activeTab === 'templates' && <PlantillasView />}
      {activeTab === 'inspiration' && <InspiracionView />}
      {activeTab === 'designs' && <MisDisenosView />}

      <ExportModal exportRef={exportRef} />
      <PhrasesModal />
      <GoogleApiModal />
    </div>
  );
};
