import React, { useState } from 'react';
import {
  MousePointer2,
  Type,
  PenTool,
  Highlighter,
  Shapes,
  Eraser,
  Hand,
  Sparkles,
  Square,
  Circle,
  Triangle,
  Diamond,
  Minus,
  ArrowUpRight,
  Spline,
  StickyNote,
  Copy,
  Trash2,
  ArrowUpToLine,
  ArrowDownToLine,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { BLACKBOARD_PALETTE } from '../constants/themes';
import type { BrushType, EraserMode, ShapeType, ToolId } from '../types/board';

interface BottomDockProps {
  isLight: boolean;
  activeTool: ToolId;
  brushType: BrushType;
  shapeType: ShapeType;
  eraserMode: EraserMode;
  strokeColor: string;
  strokeSize: number;
  strokeOpacity: number;
  hasSelection: boolean;
  onSelectTool: (tool: ToolId) => void;
  onChangeBrush: (brush: BrushType) => void;
  onChangeShape: (shape: ShapeType) => void;
  onChangeEraserMode: (mode: EraserMode) => void;
  onChangeColor: (color: string) => void;
  onChangeSize: (size: number) => void;
  onChangeOpacity: (opacity: number) => void;
  onDuplicateSelected: () => void;
  onDeleteSelected: () => void;
  onBringToFrontSelected: () => void;
  onSendToBackSelected: () => void;
}

export const BottomDock: React.FC<BottomDockProps> = ({
  isLight,
  activeTool,
  brushType,
  shapeType,
  eraserMode,
  strokeColor,
  strokeSize,
  strokeOpacity,
  hasSelection,
  onSelectTool,
  onChangeBrush,
  onChangeShape,
  onChangeEraserMode,
  onChangeColor,
  onChangeSize,
  onChangeOpacity,
  onDuplicateSelected,
  onDeleteSelected,
  onBringToFrontSelected,
  onSendToBackSelected,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const glassCls = isLight ? 'studio-glass-light' : 'studio-glass-dark';

  const tools: { id: ToolId; label: string; key: string; icon: React.ReactNode }[] = [
    { id: 'select', label: 'Select', key: 'V', icon: <MousePointer2 className="w-4 h-4" /> },
    { id: 'text', label: 'Note', key: 'T', icon: <Type className="w-4 h-4" /> },
    { id: 'pen', label: 'Pen', key: 'P', icon: <PenTool className="w-4 h-4" /> },
    { id: 'highlighter', label: 'Marker', key: 'M', icon: <Highlighter className="w-4 h-4" /> },
    { id: 'shape', label: 'Shapes', key: 'S', icon: <Shapes className="w-4 h-4" /> },
    { id: 'eraser', label: 'Eraser', key: 'E', icon: <Eraser className="w-4 h-4" /> },
    { id: 'hand', label: 'Pan', key: 'H', icon: <Hand className="w-4 h-4" /> },
    { id: 'laser', label: 'Laser', key: 'L', icon: <Sparkles className="w-4 h-4" /> },
  ];

  const shapes: { id: ShapeType; label: string; icon: React.ReactNode }[] = [
    { id: 'rect', label: 'Rectangle', icon: <Square className="w-3.5 h-3.5" /> },
    { id: 'ellipse', label: 'Circle / Ellipse', icon: <Circle className="w-3.5 h-3.5" /> },
    { id: 'triangle', label: 'Triangle', icon: <Triangle className="w-3.5 h-3.5" /> },
    { id: 'diamond', label: 'Diamond', icon: <Diamond className="w-3.5 h-3.5" /> },
    { id: 'line', label: 'Line', icon: <Minus className="w-3.5 h-3.5" /> },
    { id: 'arrow', label: 'Arrow', icon: <ArrowUpRight className="w-3.5 h-3.5" /> },
    { id: 'curved-arrow', label: 'Curved Arrow', icon: <Spline className="w-3.5 h-3.5" /> },
    { id: 'sticky', label: 'Sticky Box', icon: <StickyNote className="w-3.5 h-3.5" /> },
  ];

  const showDrawingControls =
    activeTool === 'pen' || activeTool === 'highlighter' || activeTool === 'shape';

  if (collapsed) {
    return (
      <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40">
        <button
          onClick={() => setCollapsed(false)}
          className={`px-3.5 py-1.5 rounded-full border flex items-center gap-1.5 text-xs font-semibold ${glassCls}`}
        >
          <span>Tools</span>
          <ChevronUp className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2 max-w-[96vw]">
      {/* Contextual Sub-Bar */}
      {(showDrawingControls || activeTool === 'eraser' || (activeTool === 'select' && hasSelection)) && (
        <div
          className={`studio-dock-up px-3 py-2 rounded-2xl border flex flex-wrap items-center justify-center gap-2 text-xs max-w-[calc(100vw-16px)] ${glassCls}`}
        >
          {activeTool === 'pen' && (
            <div className="flex items-center gap-1">
              {(
                [
                  ['gel', 'Gel'],
                  ['chalk', 'Chalk'],
                ] as [BrushType, string][]
              ).map(([bid, label]) => (
                <button
                  key={bid}
                  onClick={() => onChangeBrush(bid)}
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-semibold transition ${
                    brushType === bid
                      ? 'bg-cyan-400 text-zinc-950'
                      : isLight
                      ? 'hover:bg-zinc-200/70'
                      : 'hover:bg-white/10'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          {activeTool === 'shape' && (
            <div className="flex items-center gap-0.5">
              {shapes.map((sh) => (
                <button
                  key={sh.id}
                  title={sh.label}
                  onClick={() => onChangeShape(sh.id)}
                  className={`p-1.5 rounded-lg transition ${
                    shapeType === sh.id
                      ? 'bg-cyan-400 text-zinc-950'
                      : isLight
                      ? 'hover:bg-zinc-200/70'
                      : 'hover:bg-white/10'
                  }`}
                >
                  {sh.icon}
                </button>
              ))}
            </div>
          )}

          {activeTool === 'eraser' && (
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => onChangeEraserMode('stroke')}
                className={`px-2.5 py-1 rounded-xl text-[11px] font-semibold transition ${
                  eraserMode === 'stroke'
                    ? 'bg-rose-500 text-white'
                    : isLight
                    ? 'hover:bg-zinc-200/70'
                    : 'hover:bg-white/10'
                }`}
              >
                Stroke
              </button>
              <button
                onClick={() => onChangeEraserMode('precision')}
                className={`px-2.5 py-1 rounded-xl text-[11px] font-semibold transition ${
                  eraserMode === 'precision'
                    ? 'bg-rose-500 text-white'
                    : isLight
                    ? 'hover:bg-zinc-200/70'
                    : 'hover:bg-white/10'
                }`}
              >
                Precision
              </button>
              {eraserMode === 'precision' && (
                <input
                  type="range"
                  min={4}
                  max={40}
                  value={strokeSize}
                  onChange={(e) => onChangeSize(Number(e.target.value))}
                  className="w-20 accent-rose-400 ml-1"
                />
              )}
            </div>
          )}

          {showDrawingControls && (
            <>
              <div className={`w-px h-4 ${isLight ? 'bg-zinc-300' : 'bg-white/15'}`} />
              <div className="flex items-center gap-1 flex-wrap justify-center">
                {BLACKBOARD_PALETTE.map((c) => (
                  <button
                    key={c}
                    onClick={() => onChangeColor(c)}
                    className={`w-4.5 h-4.5 rounded-full border transition-transform hover:scale-115 ${
                      strokeColor.toLowerCase() === c.toLowerCase()
                        ? 'ring-2 ring-cyan-400 scale-115 border-white'
                        : 'border-white/25'
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
                <label
                  title="Custom Color"
                  className="w-5 h-5 rounded-full border border-white/30 overflow-hidden cursor-pointer ml-0.5 flex items-center justify-center"
                  style={{ background: 'conic-gradient(red, yellow, lime, aqua, blue, magenta, red)' }}
                >
                  <input
                    type="color"
                    value={strokeColor}
                    onChange={(e) => onChangeColor(e.target.value)}
                    className="opacity-0 w-0 h-0"
                  />
                </label>
              </div>

              <div className={`w-px h-4 ${isLight ? 'bg-zinc-300' : 'bg-white/15'}`} />

              <div className="flex items-center gap-1.5">
                {[2, 4, 8, 16].map((preset) => (
                  <button
                    key={preset}
                    onClick={() => onChangeSize(preset)}
                    className={`w-6 h-6 rounded-full flex items-center justify-center transition ${
                      strokeSize === preset
                        ? 'bg-cyan-500/25 ring-1 ring-cyan-400'
                        : isLight
                        ? 'hover:bg-zinc-200/70'
                        : 'hover:bg-white/10'
                    }`}
                  >
                    <span
                      className="rounded-full"
                      style={{
                        width: Math.max(3, Math.min(14, preset)),
                        height: Math.max(3, Math.min(14, preset)),
                        backgroundColor: strokeColor,
                      }}
                    />
                  </button>
                ))}
                <input
                  type="range"
                  min={1}
                  max={40}
                  value={strokeSize}
                  onChange={(e) => onChangeSize(Number(e.target.value))}
                  className="w-16 sm:w-20 accent-cyan-400"
                />
                <span className="hidden sm:inline text-[10px] opacity-60 w-8">
                  {Math.round(strokeOpacity * 100)}%
                </span>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={Math.round(strokeOpacity * 100)}
                  onChange={(e) => onChangeOpacity(Number(e.target.value) / 100)}
                  className="hidden sm:block w-14 accent-cyan-400"
                />
              </div>
            </>
          )}

          {activeTool === 'select' && hasSelection && (
            <div className="flex items-center gap-1">
              <button
                onClick={onBringToFrontSelected}
                className="px-2.5 py-1 rounded-xl hover:bg-white/10 flex items-center gap-1 text-[11px] font-medium"
              >
                <ArrowUpToLine className="w-3.5 h-3.5" /> Front
              </button>
              <button
                onClick={onSendToBackSelected}
                className="px-2.5 py-1 rounded-xl hover:bg-white/10 flex items-center gap-1 text-[11px] font-medium"
              >
                <ArrowDownToLine className="w-3.5 h-3.5" /> Back
              </button>
              <button
                onClick={onDuplicateSelected}
                className="px-2.5 py-1 rounded-xl hover:bg-white/10 flex items-center gap-1 text-[11px] font-medium"
              >
                <Copy className="w-3.5 h-3.5" /> Duplicate
              </button>
              <button
                onClick={onDeleteSelected}
                className="px-2.5 py-1 rounded-xl hover:bg-rose-500/20 text-rose-400 flex items-center gap-1 text-[11px] font-semibold"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>
          )}
        </div>
      )}

      {/* Floating Pill Main Tool Dock */}
      <div
        className={`max-w-[calc(100vw-16px)] overflow-x-auto px-2 py-1.5 rounded-full border flex items-center gap-0.5 sm:gap-1 ${glassCls}`}
      >
        {tools.map((t) => {
          const active = activeTool === t.id;
          return (
            <button
              key={t.id}
              title={`${t.label} (${t.key})`}
              onClick={() => onSelectTool(t.id)}
              className={`relative shrink-0 px-2.5 sm:px-3 py-2 rounded-full flex items-center gap-1.5 text-xs font-semibold transition-all active:scale-95 ${
                active
                  ? 'bg-cyan-400 text-zinc-950 shadow-[0_4px_18px_rgba(34,211,238,0.42)]'
                  : isLight
                  ? 'hover:bg-zinc-900/[0.06] text-zinc-700'
                  : 'hover:bg-white/[0.09] text-zinc-300'
              }`}
            >
              {t.icon}
              <span className="hidden md:inline text-[11px]">{t.label}</span>
              <span className={`hidden sm:inline text-[9px] font-mono ${active ? 'opacity-65' : 'opacity-40'}`}>
                {t.key}
              </span>
            </button>
          );
        })}

        <div className={`w-px h-5 mx-0.5 shrink-0 ${isLight ? 'bg-zinc-300' : 'bg-white/15'}`} />

        <button
          title="Collapse Dock"
          onClick={() => setCollapsed(true)}
          className={`p-2 rounded-full shrink-0 transition ${isLight ? 'hover:bg-zinc-200/70' : 'hover:bg-white/10'}`}
        >
          <ChevronDown className="w-3.5 h-3.5 opacity-65" />
        </button>
      </div>
    </div>
  );
};
