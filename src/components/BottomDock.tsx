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
  SlidersHorizontal,
  X,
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
  // Collapsed by default so the canvas breathes cleanly
  const [drawerOpen, setDrawerOpen] = useState(false);

  const glassCls = isLight ? 'studio-glass-light' : 'studio-glass-dark';
  const dividerCls = isLight ? 'bg-slate-900/[0.08]' : 'bg-white/[0.08]';
  const subtleBtnCls = isLight
    ? 'text-slate-600 hover:text-slate-950 hover:bg-slate-900/[0.05]'
    : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.07]';

  const tools: { id: ToolId; label: string; key: string; icon: React.ReactNode }[] = [
    { id: 'select', label: 'Select', key: 'V', icon: <MousePointer2 className="w-[17px] h-[17px]" strokeWidth={1.75} /> },
    { id: 'hand', label: 'Pan', key: 'H', icon: <Hand className="w-[17px] h-[17px]" strokeWidth={1.75} /> },
    { id: 'text', label: 'Note', key: 'T', icon: <Type className="w-[17px] h-[17px]" strokeWidth={1.75} /> },
    { id: 'pen', label: 'Pen', key: 'P', icon: <PenTool className="w-[17px] h-[17px]" strokeWidth={1.75} /> },
    { id: 'highlighter', label: 'Highlighter', key: 'M', icon: <Highlighter className="w-[17px] h-[17px]" strokeWidth={1.75} /> },
    { id: 'shape', label: 'Shapes', key: 'S', icon: <Shapes className="w-[17px] h-[17px]" strokeWidth={1.75} /> },
    { id: 'eraser', label: 'Eraser', key: 'E', icon: <Eraser className="w-[17px] h-[17px]" strokeWidth={1.75} /> },
    { id: 'laser', label: 'Laser', key: 'L', icon: <Sparkles className="w-[17px] h-[17px]" strokeWidth={1.75} /> },
  ];

  const shapes: { id: ShapeType; label: string; icon: React.ReactNode }[] = [
    { id: 'rect', label: 'Rectangle', icon: <Square className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'ellipse', label: 'Ellipse', icon: <Circle className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'triangle', label: 'Triangle', icon: <Triangle className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'diamond', label: 'Diamond', icon: <Diamond className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'line', label: 'Line', icon: <Minus className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'arrow', label: 'Arrow', icon: <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'curved-arrow', label: 'Curved arrow', icon: <Spline className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'sticky', label: 'Sticky frame', icon: <StickyNote className="w-4 h-4" strokeWidth={1.75} /> },
  ];

  const toolSupportsProps =
    activeTool === 'pen' ||
    activeTool === 'highlighter' ||
    activeTool === 'shape' ||
    activeTool === 'eraser';

  const sectionLabelCls = 'text-[10px] font-semibold uppercase tracking-[0.08em] opacity-50 mb-1.5';

  const drawerTitle =
    activeTool === 'pen'
      ? 'Pen'
      : activeTool === 'highlighter'
      ? 'Highlighter'
      : activeTool === 'shape'
      ? 'Shape'
      : activeTool === 'eraser'
      ? 'Eraser'
      : 'Properties';

  return (
    <>
      {/* Collapsible Right-Side Floating Properties Drawer (closed by default) */}
      {drawerOpen && (
        <aside
          aria-label="Tool properties"
          className={`studio-slide-right fixed z-40 rounded-2xl border p-3.5 space-y-3.5
            right-3 top-[62px] w-[228px]
            max-sm:top-auto max-sm:bottom-[72px] max-sm:left-2.5 max-sm:right-2.5 max-sm:w-auto max-sm:max-h-[52dvh] max-sm:overflow-y-auto
            ${glassCls}`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold tracking-[-0.01em]">{drawerTitle}</span>
            <button
              onClick={() => setDrawerOpen(false)}
              aria-label="Close properties"
              className={`w-6 h-6 rounded-md flex items-center justify-center transition-colors ${subtleBtnCls}`}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Pen Brush Style */}
          {activeTool === 'pen' && (
            <div>
              <div className={sectionLabelCls}>Brush</div>
              <div
                className={`grid grid-cols-2 p-0.5 rounded-lg border ${
                  isLight ? 'bg-slate-900/[0.03] border-slate-900/[0.06]' : 'bg-white/[0.03] border-white/[0.06]'
                }`}
              >
                {(
                  [
                    ['gel', 'Gel'],
                    ['chalk', 'Chalk'],
                  ] as [BrushType, string][]
                ).map(([bid, label]) => (
                  <button
                    key={bid}
                    onClick={() => onChangeBrush(bid)}
                    className={`py-1.5 rounded-md text-[11px] font-medium transition-colors ${
                      brushType === bid
                        ? 'bg-[#5290ff] text-white'
                        : subtleBtnCls
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Shape Selector Grid */}
          {activeTool === 'shape' && (
            <div>
              <div className={sectionLabelCls}>Geometry</div>
              <div className="grid grid-cols-4 gap-1">
                {shapes.map((sh) => (
                  <button
                    key={sh.id}
                    title={sh.label}
                    aria-label={sh.label}
                    onClick={() => onChangeShape(sh.id)}
                    className={`h-8 rounded-lg flex items-center justify-center transition-colors ${
                      shapeType === sh.id
                        ? 'bg-[#5290ff] text-white'
                        : isLight
                        ? 'bg-slate-900/[0.03] hover:bg-slate-900/[0.07] text-slate-600'
                        : 'bg-white/[0.04] hover:bg-white/[0.09] text-zinc-300'
                    }`}
                  >
                    {sh.icon}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Eraser Controls */}
          {activeTool === 'eraser' ? (
            <div className="space-y-3">
              <div>
                <div className={sectionLabelCls}>Mode</div>
                <div
                  className={`grid grid-cols-2 p-0.5 rounded-lg border ${
                    isLight ? 'bg-slate-900/[0.03] border-slate-900/[0.06]' : 'bg-white/[0.03] border-white/[0.06]'
                  }`}
                >
                  {(
                    [
                      ['stroke', 'Stroke'],
                      ['precision', 'Precision'],
                    ] as [EraserMode, string][]
                  ).map(([mid, label]) => (
                    <button
                      key={mid}
                      onClick={() => onChangeEraserMode(mid)}
                      className={`py-1.5 rounded-md text-[11px] font-medium transition-colors ${
                        eraserMode === mid
                          ? 'bg-rose-500 text-white'
                          : subtleBtnCls
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {eraserMode === 'precision' && (
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.08em] opacity-50">
                      Radius
                    </span>
                    <span className="font-mono text-[10px] tabular-nums opacity-70">{strokeSize}px</span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={40}
                    value={strokeSize}
                    onChange={(e) => onChangeSize(Number(e.target.value))}
                    className={`w-full studio-range studio-range-danger ${
                      isLight ? 'studio-range-light' : 'studio-range-dark'
                    }`}
                  />
                </div>
              )}
            </div>
          ) : (
            <>
              {/* Stroke Color */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.08em] opacity-50">
                    Stroke
                  </span>
                  <span className="font-mono text-[10px] uppercase opacity-55">{strokeColor}</span>
                </div>
                <div className="grid grid-cols-6 gap-1.5">
                  {BLACKBOARD_PALETTE.map((c) => {
                    const active = strokeColor.toLowerCase() === c.toLowerCase();
                    return (
                      <button
                        key={c}
                        title={c}
                        onClick={() => onChangeColor(c)}
                        className={`w-6 h-6 rounded-md transition-transform hover:scale-105 ${
                          active
                            ? 'ring-2 ring-[#5290ff] ring-offset-2 ' +
                              (isLight ? 'ring-offset-white' : 'ring-offset-[#14161c]')
                            : 'border ' + (isLight ? 'border-slate-900/12' : 'border-white/15')
                        }`}
                        style={{ backgroundColor: c }}
                      />
                    );
                  })}
                </div>

                <label
                  className={`mt-2 h-7 px-2 rounded-lg border flex items-center justify-between cursor-pointer text-[11px] font-medium transition-colors ${
                    isLight
                      ? 'border-slate-900/[0.08] hover:bg-slate-900/[0.03]'
                      : 'border-white/[0.08] hover:bg-white/[0.04]'
                  }`}
                >
                  <span className="opacity-70">Custom color</span>
                  <span
                    className="w-4 h-4 rounded border border-white/25"
                    style={{ background: 'conic-gradient(#5290ff, #34b87a, #e2a43b, #e0607e, #8e78f2, #5290ff)' }}
                  />
                  <input
                    type="color"
                    value={strokeColor}
                    onChange={(e) => onChangeColor(e.target.value)}
                    className="sr-only"
                  />
                </label>
              </div>

              {/* Stroke Width */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.08em] opacity-50">
                    Width
                  </span>
                  <span className="font-mono text-[10px] tabular-nums opacity-70">{strokeSize}px</span>
                </div>
                <div className="grid grid-cols-4 gap-1 mb-2">
                  {[2, 4, 8, 16].map((preset) => (
                    <button
                      key={preset}
                      onClick={() => onChangeSize(preset)}
                      className={`h-7 rounded-lg flex items-center justify-center transition-colors ${
                        strokeSize === preset
                          ? 'bg-[#5290ff]/16 ring-1 ring-[#5290ff]/60'
                          : isLight
                          ? 'bg-slate-900/[0.03] hover:bg-slate-900/[0.07]'
                          : 'bg-white/[0.04] hover:bg-white/[0.08]'
                      }`}
                    >
                      <span
                        className="rounded-full"
                        style={{
                          width: Math.max(3, Math.min(12, preset)),
                          height: Math.max(3, Math.min(12, preset)),
                          backgroundColor: isLight && strokeColor.toLowerCase() === '#e8ecf2' ? '#1e232e' : strokeColor,
                        }}
                      />
                    </button>
                  ))}
                </div>
                <input
                  type="range"
                  min={1}
                  max={40}
                  value={strokeSize}
                  onChange={(e) => onChangeSize(Number(e.target.value))}
                  className={`w-full studio-range ${
                    isLight ? 'studio-range-light' : 'studio-range-dark'
                  }`}
                />
              </div>

              {/* Opacity */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.08em] opacity-50">
                    Opacity
                  </span>
                  <span className="font-mono text-[10px] tabular-nums opacity-70">
                    {Math.round(strokeOpacity * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={Math.round(strokeOpacity * 100)}
                  onChange={(e) => onChangeOpacity(Number(e.target.value) / 100)}
                  className={`w-full studio-range ${
                    isLight ? 'studio-range-light' : 'studio-range-dark'
                  }`}
                />
              </div>

              {/* Live Preview */}
              <div
                className={`h-9 rounded-lg border flex items-center justify-center ${
                  isLight
                    ? 'bg-slate-900/[0.025] border-slate-900/[0.06]'
                    : 'bg-white/[0.025] border-white/[0.06]'
                }`}
              >
                <svg width="140" height="22" viewBox="0 0 140 22" fill="none">
                  <path
                    d="M8 14C34 4 58 18 84 10C102 5 118 14 132 11"
                    stroke={strokeColor}
                    strokeWidth={Math.min(14, Math.max(1.5, strokeSize))}
                    strokeOpacity={activeTool === 'highlighter' ? Math.min(strokeOpacity, 0.36) : strokeOpacity}
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </>
          )}
        </aside>
      )}

      {/* Centered Bottom Floating Pill Dock */}
      <div className="fixed studio-safe-bottom left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2 max-w-[calc(100vw-16px)]">
        {/* Contextual slim selection pill */}
        {activeTool === 'select' && hasSelection && (
          <div
            className={`studio-dock-up px-1.5 py-1 rounded-full border flex items-center gap-0.5 text-xs ${glassCls}`}
          >
            <button
              onClick={onBringToFrontSelected}
              title="Bring to front"
              className={`px-2.5 py-1 rounded-full flex items-center gap-1.5 text-[11px] font-medium transition-colors ${subtleBtnCls}`}
            >
              <ArrowUpToLine className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span className="hidden sm:inline">Front</span>
            </button>
            <button
              onClick={onSendToBackSelected}
              title="Send to back"
              className={`px-2.5 py-1 rounded-full flex items-center gap-1.5 text-[11px] font-medium transition-colors ${subtleBtnCls}`}
            >
              <ArrowDownToLine className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span className="hidden sm:inline">Back</span>
            </button>
            <button
              onClick={onDuplicateSelected}
              title="Duplicate (Ctrl+D)"
              className={`px-2.5 py-1 rounded-full flex items-center gap-1.5 text-[11px] font-medium transition-colors ${subtleBtnCls}`}
            >
              <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span className="hidden sm:inline">Duplicate</span>
            </button>
            <div className={`w-px h-3.5 mx-0.5 ${dividerCls}`} />
            <button
              onClick={onDeleteSelected}
              title="Delete (Del)"
              className={`px-2.5 py-1 rounded-full flex items-center gap-1.5 text-[11px] font-medium transition-colors ${
                isLight
                  ? 'text-rose-600 hover:bg-rose-500/[0.08]'
                  : 'text-rose-400 hover:bg-rose-500/[0.14]'
              }`}
            >
              <Trash2 className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span className="hidden sm:inline">Delete</span>
            </button>
          </div>
        )}

        {/* Main Tool Pill Dock */}
        <nav
          aria-label="Canvas tools"
          className={`max-w-[calc(100vw-16px)] px-1.5 py-1.5 rounded-2xl border flex items-center gap-0.5 overflow-x-auto sm:overflow-visible no-scrollbar ${glassCls}`}
        >
          {tools.map((t) => {
            const active = activeTool === t.id;
            return (
              <button
                key={t.id}
                aria-label={`${t.label} (${t.key})`}
                aria-pressed={active}
                onClick={() => onSelectTool(t.id)}
                className={`dock-btn relative shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-all active:scale-95 ${
                  active
                    ? 'bg-[#5290ff] text-white shadow-[0_2px_10px_rgba(82,144,255,0.34)]'
                    : subtleBtnCls
                }`}
              >
                {t.icon}
                <span
                  className={`dock-tip hidden sm:flex absolute bottom-full left-1/2 mb-2.5 px-2 py-1 rounded-lg border text-[11px] font-medium whitespace-nowrap items-center gap-1.5 shadow-lg ${
                    isLight
                      ? 'bg-slate-900 border-slate-800 text-white'
                      : 'bg-[#1b1e26] border-white/10 text-zinc-100'
                  }`}
                >
                  <span>{t.label}</span>
                  <kbd className="font-mono text-[9px] px-1 py-0.5 rounded bg-white/12 opacity-80">
                    {t.key}
                  </kbd>
                </span>
              </button>
            );
          })}

          <div className={`w-px h-5 mx-1 shrink-0 ${dividerCls}`} />

          {/* Properties Drawer Toggle (collapsed by default) */}
          <button
            aria-label="Toggle stroke properties"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((v) => !v)}
            className={`dock-btn relative shrink-0 h-9 px-2 rounded-xl flex items-center gap-1.5 transition-all active:scale-95 ${
              drawerOpen
                ? isLight
                  ? 'bg-slate-900/[0.08] text-slate-950'
                  : 'bg-white/[0.12] text-white'
                : subtleBtnCls
            }`}
          >
            {activeTool === 'eraser' ? (
              <SlidersHorizontal className="w-[15px] h-[15px]" strokeWidth={1.75} />
            ) : (
              <>
                <span
                  className={`w-3.5 h-3.5 rounded-full border transition-transform ${
                    isLight ? 'border-slate-900/15' : 'border-white/25'
                  } ${toolSupportsProps ? 'scale-105' : 'opacity-75'}`}
                  style={{ backgroundColor: strokeColor }}
                />
                <span className="font-mono text-[10px] tabular-nums opacity-70 hidden sm:inline">
                  {strokeSize}
                </span>
              </>
            )}
            <span
              className={`dock-tip hidden sm:flex absolute bottom-full left-1/2 mb-2.5 px-2 py-1 rounded-lg border text-[11px] font-medium whitespace-nowrap items-center gap-1.5 shadow-lg ${
                isLight
                  ? 'bg-slate-900 border-slate-800 text-white'
                  : 'bg-[#1b1e26] border-white/10 text-zinc-100'
              }`}
            >
              <span>{drawerOpen ? 'Hide properties' : 'Style & size'}</span>
            </span>
          </button>
        </nav>
      </div>
    </>
  );
};
