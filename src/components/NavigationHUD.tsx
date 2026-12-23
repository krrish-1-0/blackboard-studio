import React, { useEffect, useRef } from 'react';
import { ZoomIn, ZoomOut, Maximize2, Compass } from 'lucide-react';
import { NOTE_THEMES } from '../constants/themes';
import type { Camera, DrawingElement, NoteCard } from '../types/board';
import { getContentBounds, getElementBounds } from '../utils/drawingEngine';

interface NavigationHUDProps {
  isLight: boolean;
  camera: Camera;
  viewportW: number;
  viewportH: number;
  elements: DrawingElement[];
  notes: NoteCard[];
  onZoomStep: (delta: number) => void;
  onFitAll: () => void;
  onResetOrigin: () => void;
  onJumpToWorld: (wx: number, wy: number) => void;
}

export const NavigationHUD: React.FC<NavigationHUDProps> = ({
  isLight,
  camera,
  viewportW,
  viewportH,
  elements,
  notes,
  onZoomStep,
  onFitAll,
  onResetOrigin,
  onJumpToWorld,
}) => {
  const miniRef = useRef<HTMLCanvasElement>(null);
  const mapInfoRef = useRef<{ minX: number; minY: number; scale: number }>({
    minX: 0,
    minY: 0,
    scale: 0.1,
  });

  useEffect(() => {
    const canvas = miniRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 164;
    const H = 96;
    ctx.clearRect(0, 0, W, H);

    const content = getContentBounds(elements, notes) ?? {
      x: -400,
      y: -300,
      w: 1200,
      h: 900,
    };

    const viewWorld = {
      x: -camera.x / camera.zoom,
      y: -camera.y / camera.zoom,
      w: viewportW / camera.zoom,
      h: viewportH / camera.zoom,
    };

    const minX = Math.min(content.x, viewWorld.x) - 120;
    const minY = Math.min(content.y, viewWorld.y) - 120;
    const maxX = Math.max(content.x + content.w, viewWorld.x + viewWorld.w) + 120;
    const maxY = Math.max(content.y + content.h, viewWorld.y + viewWorld.h) + 120;

    const spanW = Math.max(400, maxX - minX);
    const spanH = Math.max(300, maxY - minY);
    const scale = Math.min(W / spanW, H / spanH);

    mapInfoRef.current = { minX, minY, scale };

    for (const el of elements) {
      const b = getElementBounds(el);
      ctx.fillStyle = el.color;
      ctx.globalAlpha = 0.72;
      ctx.fillRect(
        (b.x - minX) * scale,
        (b.y - minY) * scale,
        Math.max(2, b.w * scale),
        Math.max(2, b.h * scale)
      );
    }

    for (const n of notes) {
      ctx.fillStyle = NOTE_THEMES[n.theme].accent;
      ctx.globalAlpha = 0.9;
      ctx.fillRect(
        (n.x - minX) * scale,
        (n.y - minY) * scale,
        Math.max(4, n.width * scale),
        Math.max(3, n.height * scale)
      );
    }

    ctx.globalAlpha = 1;
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(
      (viewWorld.x - minX) * scale,
      (viewWorld.y - minY) * scale,
      viewWorld.w * scale,
      viewWorld.h * scale
    );
  }, [camera, viewportW, viewportH, elements, notes]);

  const handleMinimapPointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const { minX, minY, scale } = mapInfoRef.current;
    onJumpToWorld(minX + mx / scale, minY + my / scale);
  };

  const glassCls = isLight ? 'studio-glass-light' : 'studio-glass-dark';

  return (
    <div className="fixed bottom-[76px] sm:bottom-3 right-2.5 sm:right-3 z-30 flex flex-col items-end gap-2">
      {/* Live Minimap */}
      <div className={`hidden sm:block p-1.5 rounded-2xl border ${glassCls}`}>
        <canvas
          ref={miniRef}
          width={164}
          height={96}
          onPointerDown={(e) => {
            handleMinimapPointer(e);
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (e.buttons === 1) handleMinimapPointer(e);
          }}
          className="rounded-xl cursor-crosshair block"
          style={{ backgroundColor: isLight ? 'rgba(0,0,0,0.035)' : 'rgba(255,255,255,0.03)' }}
        />
      </div>

      {/* Crisp Zoom Capsule */}
      <div className={`px-2 py-1.5 rounded-full border flex items-center gap-0.5 text-xs ${glassCls}`}>
        <button title="Zoom Out" onClick={() => onZoomStep(-0.15)} className="p-1.5 rounded-full hover:bg-white/10 transition">
          <ZoomOut className="w-3.5 h-3.5" />
        </button>
        <span className="w-11 text-center font-mono text-[11px] font-bold">
          {Math.round(camera.zoom * 100)}%
        </span>
        <button title="Zoom In" onClick={() => onZoomStep(0.15)} className="p-1.5 rounded-full hover:bg-white/10 transition">
          <ZoomIn className="w-3.5 h-3.5" />
        </button>
        <div className={`w-px h-4 mx-0.5 ${isLight ? 'bg-zinc-300' : 'bg-white/15'}`} />
        <button title="Fit All Content" onClick={onFitAll} className="p-1.5 rounded-full hover:bg-white/10 transition">
          <Maximize2 className="w-3.5 h-3.5" />
        </button>
        <button title="Reset Origin" onClick={onResetOrigin} className="p-1.5 rounded-full hover:bg-white/10 transition">
          <Compass className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
