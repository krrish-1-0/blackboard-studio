import React, { useEffect, useRef, useState } from 'react';
import { ZoomIn, ZoomOut, Maximize2, Compass, Map as MapIcon } from 'lucide-react';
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
  const [showMinimap, setShowMinimap] = useState(true);
  const miniRef = useRef<HTMLCanvasElement>(null);
  const mapInfoRef = useRef<{ minX: number; minY: number; scale: number }>({
    minX: 0,
    minY: 0,
    scale: 0.1,
  });

  useEffect(() => {
    if (!showMinimap) return;
    const canvas = miniRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 156;
    const H = 90;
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
      ctx.globalAlpha = 0.65;
      ctx.fillRect(
        (b.x - minX) * scale,
        (b.y - minY) * scale,
        Math.max(2, b.w * scale),
        Math.max(2, b.h * scale)
      );
    }

    for (const n of notes) {
      ctx.fillStyle = NOTE_THEMES[n.theme].accent;
      ctx.globalAlpha = 0.78;
      ctx.fillRect(
        (n.x - minX) * scale,
        (n.y - minY) * scale,
        Math.max(4, n.width * scale),
        Math.max(3, n.height * scale)
      );
    }

    ctx.globalAlpha = 1;
    ctx.strokeStyle = '#5290ff';
    ctx.fillStyle = 'rgba(82, 144, 255, 0.1)';
    ctx.lineWidth = 1.25;
    const vx = (viewWorld.x - minX) * scale;
    const vy = (viewWorld.y - minY) * scale;
    const vw = viewWorld.w * scale;
    const vh = viewWorld.h * scale;
    ctx.fillRect(vx, vy, vw, vh);
    ctx.strokeRect(vx, vy, vw, vh);
  }, [camera, viewportW, viewportH, elements, notes, showMinimap]);

  const handleMinimapPointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const { minX, minY, scale } = mapInfoRef.current;
    onJumpToWorld(minX + mx / scale, minY + my / scale);
  };

  const glassCls = isLight ? 'studio-glass-light' : 'studio-glass-dark';
  const dividerCls = isLight ? 'bg-slate-900/[0.08]' : 'bg-white/[0.08]';
  const btnCls = `w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
    isLight
      ? 'text-slate-600 hover:text-slate-950 hover:bg-slate-900/[0.06]'
      : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.08]'
  }`;

  return (
    <div className="fixed bottom-[68px] sm:bottom-3 right-2.5 sm:right-3 z-30 flex flex-col items-end gap-2">
      {/* Collapsible Live Minimap (desktop) */}
      {showMinimap && (
        <div className={`studio-dock-up hidden sm:block p-1 rounded-xl border ${glassCls}`}>
          <canvas
            ref={miniRef}
            width={156}
            height={90}
            onPointerDown={(e) => {
              handleMinimapPointer(e);
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (e.buttons === 1) handleMinimapPointer(e);
            }}
            className="rounded-lg cursor-crosshair block"
            style={{
              backgroundColor: isLight ? 'rgba(15, 23, 42, 0.025)' : 'rgba(255, 255, 255, 0.025)',
            }}
          />
        </div>
      )}

      {/* Minimal Zoom Capsule */}
      <div className={`px-1 py-1 rounded-xl border flex items-center gap-0.5 text-xs ${glassCls}`}>
        <button title="Zoom out" aria-label="Zoom out" onClick={() => onZoomStep(-0.15)} className={btnCls}>
          <ZoomOut className="w-3.5 h-3.5" strokeWidth={1.75} />
        </button>
        <button
          title="Reset to origin & 100%"
          onClick={onResetOrigin}
          className={`h-7 px-1.5 min-w-[44px] rounded-lg font-mono text-[11px] font-medium tabular-nums transition-colors ${
            isLight
              ? 'text-slate-700 hover:bg-slate-900/[0.05]'
              : 'text-zinc-300 hover:bg-white/[0.07]'
          }`}
        >
          {Math.round(camera.zoom * 100)}%
        </button>
        <button title="Zoom in" aria-label="Zoom in" onClick={() => onZoomStep(0.15)} className={btnCls}>
          <ZoomIn className="w-3.5 h-3.5" strokeWidth={1.75} />
        </button>

        <div className={`w-px h-3.5 mx-0.5 ${dividerCls}`} />

        <button title="Fit all content" aria-label="Fit all content" onClick={onFitAll} className={btnCls}>
          <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.75} />
        </button>
        <button
          title="Reset origin"
          aria-label="Reset origin"
          onClick={onResetOrigin}
          className={`${btnCls} hidden sm:flex`}
        >
          <Compass className="w-3.5 h-3.5" strokeWidth={1.75} />
        </button>
        <button
          title={showMinimap ? 'Hide minimap' : 'Show minimap'}
          aria-label={showMinimap ? 'Hide minimap' : 'Show minimap'}
          onClick={() => setShowMinimap((v) => !v)}
          className={`${btnCls} hidden sm:flex ${
            showMinimap ? 'text-[#5290ff]' : ''
          }`}
        >
          <MapIcon className="w-3.5 h-3.5" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
};
