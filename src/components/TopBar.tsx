import React, { useEffect, useState } from 'react';
import {
  PanelLeft,
  Undo2,
  Redo2,
  Plus,
  Share2,
  ClipboardCopy,
  Image as ImageIcon,
  FileText,
  Download,
  ChevronUp,
  ChevronDown,
  Palette,
  Grid,
  CheckCircle2,
  HelpCircle,
  Trash2,
} from 'lucide-react';
import { BOARD_THEMES, NOTE_THEMES } from '../constants/themes';
import type { GridStyle, NoteThemeId, ThemeId } from '../types/board';

interface TopBarProps {
  boardName: string;
  themeId: ThemeId;
  gridStyle: GridStyle;
  canUndo: boolean;
  canRedo: boolean;
  savedStatus: 'saved' | 'saving';
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  onRenameBoard: (name: string) => void;
  onUndo: () => void;
  onRedo: () => void;
  onChangeTheme: (theme: ThemeId) => void;
  onChangeGrid: (grid: GridStyle) => void;
  onAddNote: (theme: NoteThemeId) => void;
  onClearBoard: () => void;
  onCopyMarkdown: () => void;
  onCopyImage: () => void;
  onExportPNG: () => void;
  onExportPDF: (mode: 'dark' | 'light') => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  boardName,
  themeId,
  gridStyle,
  canUndo,
  canRedo,
  savedStatus,
  onToggleSidebar,
  onRenameBoard,
  onUndo,
  onRedo,
  onChangeTheme,
  onChangeGrid,
  onAddNote,
  onClearBoard,
  onCopyMarkdown,
  onCopyImage,
  onExportPNG,
  onExportPDF,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [menuOpen, setMenuOpen] = useState<'none' | 'theme' | 'note' | 'export' | 'help'>('none');
  const isLight = BOARD_THEMES[themeId].isLight;

  useEffect(() => {
    if (menuOpen === 'none') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen('none');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const glassCls = isLight ? 'studio-glass-light' : 'studio-glass-dark';

  const btnCls = `p-1.5 rounded-xl transition-all active:scale-95 flex items-center gap-1.5 text-xs font-medium ${
    isLight ? 'hover:bg-zinc-900/[0.06] text-zinc-700' : 'hover:bg-white/[0.09] text-zinc-300 hover:text-white'
  }`;

  if (collapsed) {
    return (
      <div className="fixed top-3 left-1/2 -translate-x-1/2 z-40">
        <button
          onClick={() => setCollapsed(false)}
          className={`px-3.5 py-1.5 rounded-full border flex items-center gap-2 text-xs font-semibold transition hover:scale-[1.02] ${glassCls}`}
        >
          <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
          <span className="max-w-[160px] truncate">{boardName}</span>
          <ChevronDown className="w-3.5 h-3.5 opacity-70" />
        </button>
      </div>
    );
  }

  return (
    <>
      {menuOpen !== 'none' && (
        <div className="fixed inset-0 z-30" onClick={() => setMenuOpen('none')} aria-hidden="true" />
      )}

      <header
        className={`fixed top-2.5 sm:top-3 left-2 sm:left-3 right-2 sm:right-3 z-40 h-12 px-2.5 sm:px-3.5 rounded-2xl border flex items-center justify-between gap-1.5 sm:gap-2.5 ${glassCls}`}
      >
        {/* Left: Sidebar + Brand Mark + Title + Live Save Status */}
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <button title="Notebooks & Boards" onClick={onToggleSidebar} className={btnCls}>
            <PanelLeft className="w-4 h-4" />
          </button>

          <div
            className="hidden sm:flex w-7 h-7 rounded-lg items-center justify-center font-bold text-[11px] text-zinc-950 shrink-0 shadow-[0_0_16px_rgba(34,211,238,0.35)]"
            style={{ background: 'linear-gradient(135deg, #22d3ee, #a78bfa)' }}
          >
            OB
          </div>

          <input
            type="text"
            value={boardName}
            onChange={(e) => onRenameBoard(e.target.value)}
            className={`bg-transparent text-xs sm:text-sm font-semibold outline-none w-24 sm:w-44 truncate px-1.5 py-1 rounded-lg transition ${
              isLight ? 'hover:bg-black/5 focus:bg-black/5' : 'hover:bg-white/[0.06] focus:bg-white/[0.08]'
            }`}
            style={{ fontFamily: "'Plus Jakarta Sans', Inter, sans-serif" }}
          />

          <span
            className={`hidden md:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium ${
              isLight ? 'bg-emerald-500/10 text-emerald-700' : 'bg-emerald-500/12 text-emerald-300'
            }`}
          >
            <CheckCircle2 className={`w-3 h-3 ${savedStatus === 'saving' ? 'animate-pulse text-amber-400' : ''}`} />
            {savedStatus === 'saving' ? 'Saving' : 'Saved'}
          </span>
        </div>

        {/* Center: Undo/Redo Capsule + Theme/Grid + +Note Split Button */}
        <div className="flex items-center gap-1 sm:gap-1.5">
          <div
            className={`flex items-center p-0.5 rounded-xl border ${
              isLight ? 'bg-zinc-100/80 border-zinc-200' : 'bg-white/[0.04] border-white/[0.08]'
            }`}
          >
            <button
              title="Undo (Ctrl+Z)"
              disabled={!canUndo}
              onClick={onUndo}
              className={`${btnCls} !p-1.5 ${!canUndo ? 'opacity-30 pointer-events-none' : ''}`}
            >
              <Undo2 className="w-3.5 h-3.5" />
            </button>
            <button
              title="Redo (Ctrl+Y)"
              disabled={!canRedo}
              onClick={onRedo}
              className={`${btnCls} !p-1.5 ${!canRedo ? 'opacity-30 pointer-events-none' : ''}`}
            >
              <Redo2 className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Theme & Grid Popover */}
          <div className="relative">
            <button
              title="Board Theme & Grid"
              onClick={() => setMenuOpen(menuOpen === 'theme' ? 'none' : 'theme')}
              className={`${btnCls} border ${
                menuOpen === 'theme'
                  ? 'border-cyan-400/50 bg-cyan-500/15 text-cyan-400'
                  : isLight
                  ? 'border-zinc-200'
                  : 'border-white/[0.08]'
              }`}
            >
              <Palette className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Theme</span>
            </button>

            {menuOpen === 'theme' && (
              <div
                className={`studio-pop absolute left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 top-11 w-64 p-3.5 rounded-2xl border space-y-3.5 ${glassCls}`}
              >
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest opacity-55 mb-2">
                    Surface Theme
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(Object.keys(BOARD_THEMES) as ThemeId[]).map((tid) => {
                      const t = BOARD_THEMES[tid];
                      return (
                        <button
                          key={tid}
                          onClick={() => onChangeTheme(tid)}
                          className={`px-2.5 py-2 rounded-xl border text-[11px] font-semibold flex items-center gap-2 transition ${
                            themeId === tid
                              ? 'border-cyan-400 bg-cyan-500/12 ring-1 ring-cyan-400/40'
                              : isLight
                              ? 'border-zinc-200 hover:bg-zinc-100'
                              : 'border-white/10 hover:bg-white/[0.06]'
                          }`}
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-white/30 shrink-0 shadow-sm"
                            style={{ backgroundColor: t.bg }}
                          />
                          <span className="truncate">{t.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest opacity-55 mb-2 flex items-center gap-1.5">
                    <Grid className="w-3 h-3" /> Grid Style
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        ['solid', 'Solid'],
                        ['dots', 'Dot Grid'],
                        ['graph', 'Graph'],
                        ['ruled', 'Ruled'],
                      ] as [GridStyle, string][]
                    ).map(([gid, label]) => (
                      <button
                        key={gid}
                        onClick={() => onChangeGrid(gid)}
                        className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold transition ${
                          gridStyle === gid
                            ? 'border-cyan-400 bg-cyan-500/15 text-cyan-400'
                            : isLight
                            ? 'border-zinc-200 hover:bg-zinc-100'
                            : 'border-white/10 hover:bg-white/[0.06]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={`pt-2.5 border-t ${isLight ? 'border-zinc-200' : 'border-white/10'}`}>
                  <button
                    onClick={() => {
                      setMenuOpen('none');
                      onClearBoard();
                    }}
                    className="w-full py-2 px-2.5 rounded-xl text-[11px] font-semibold text-rose-400 hover:bg-rose-500/15 flex items-center justify-center gap-1.5 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Clear Entire Board
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* + Note Split Action */}
          <div className="relative flex items-center">
            <button
              title="Add Note (or double-click canvas)"
              onClick={() => {
                onAddNote('cyan');
                setMenuOpen('none');
              }}
              className="px-2.5 py-1.5 rounded-l-xl bg-cyan-400 hover:bg-cyan-300 text-zinc-950 text-xs font-bold flex items-center gap-1 transition active:scale-95 shadow-[0_4px_16px_rgba(34,211,238,0.28)]"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.6]" />
              <span className="hidden sm:inline">Note</span>
            </button>
            <button
              title="Pick Note Color"
              onClick={() => setMenuOpen(menuOpen === 'note' ? 'none' : 'note')}
              className="px-1.5 py-1.5 rounded-r-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 border-l border-zinc-950/20 transition flex items-center"
            >
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {menuOpen === 'note' && (
              <div className={`studio-pop absolute right-0 top-11 w-64 p-2 rounded-2xl border space-y-1 ${glassCls}`}>
                {(Object.keys(NOTE_THEMES) as NoteThemeId[]).map((ntid) => {
                  const nt = NOTE_THEMES[ntid];
                  return (
                    <button
                      key={ntid}
                      onClick={() => {
                        onAddNote(ntid);
                        setMenuOpen('none');
                      }}
                      className={`w-full px-2.5 py-2 rounded-xl flex items-center gap-2.5 text-left transition ${
                        isLight ? 'hover:bg-zinc-100' : 'hover:bg-white/[0.08]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0"
                        style={{ backgroundColor: nt.accent, boxShadow: `0 0 10px ${nt.accent}` }}
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold">{nt.label}</div>
                        <div className="text-[10px] opacity-60 truncate">{nt.role}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right: Export + Help + Collapse */}
        <div className="flex items-center gap-1">
          <div className="relative">
            <button
              title="Copy & Export"
              onClick={() => setMenuOpen(menuOpen === 'export' ? 'none' : 'export')}
              className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition active:scale-95 ${
                menuOpen === 'export'
                  ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-400'
                  : isLight
                  ? 'border-zinc-200 hover:bg-zinc-100'
                  : 'border-white/[0.1] hover:bg-white/[0.08]'
              }`}
            >
              <Share2 className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Export</span>
            </button>

            {menuOpen === 'export' && (
              <div className={`studio-pop absolute right-0 top-11 w-64 p-2 rounded-2xl border space-y-1 ${glassCls}`}>
                <button
                  onClick={() => {
                    onCopyMarkdown();
                    setMenuOpen('none');
                  }}
                  className={`w-full px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-2.5 ${
                    isLight ? 'hover:bg-zinc-100' : 'hover:bg-white/[0.08]'
                  }`}
                >
                  <ClipboardCopy className="w-4 h-4 text-cyan-400" />
                  Copy Notes (Markdown)
                </button>
                <button
                  onClick={() => {
                    onCopyImage();
                    setMenuOpen('none');
                  }}
                  className={`w-full px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-2.5 ${
                    isLight ? 'hover:bg-zinc-100' : 'hover:bg-white/[0.08]'
                  }`}
                >
                  <ImageIcon className="w-4 h-4 text-amber-400" />
                  Copy Board Image (PNG)
                </button>

                <div className={`h-px my-1 ${isLight ? 'bg-zinc-200' : 'bg-white/10'}`} />

                <button
                  onClick={() => {
                    onExportPDF('dark');
                    setMenuOpen('none');
                  }}
                  className={`w-full px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-2.5 ${
                    isLight ? 'hover:bg-zinc-100' : 'hover:bg-white/[0.08]'
                  }`}
                >
                  <FileText className="w-4 h-4 text-violet-400" />
                  Export PDF (Dark Board)
                </button>
                <button
                  onClick={() => {
                    onExportPDF('light');
                    setMenuOpen('none');
                  }}
                  className={`w-full px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-2.5 ${
                    isLight ? 'hover:bg-zinc-100' : 'hover:bg-white/[0.08]'
                  }`}
                >
                  <FileText className="w-4 h-4 text-emerald-400" />
                  Export PDF (Print Light)
                </button>
                <button
                  onClick={() => {
                    onExportPNG();
                    setMenuOpen('none');
                  }}
                  className={`w-full px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-2.5 ${
                    isLight ? 'hover:bg-zinc-100' : 'hover:bg-white/[0.08]'
                  }`}
                >
                  <Download className="w-4 h-4 text-pink-400" />
                  Export High-Res PNG
                </button>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              title="Quick Guide & Shortcuts"
              onClick={() => setMenuOpen(menuOpen === 'help' ? 'none' : 'help')}
              className={btnCls}
            >
              <HelpCircle className="w-4 h-4 opacity-75" />
            </button>

            {menuOpen === 'help' && (
              <div className={`studio-pop absolute right-0 top-11 w-64 p-3.5 rounded-2xl border space-y-2 text-xs ${glassCls}`}>
                <div className="font-bold text-cyan-400">Shortcuts &amp; Gestures</div>
                <ul className="space-y-1.5 text-[11px] opacity-85">
                  <li><strong>Double-click</strong> empty space → New Note</li>
                  <li><strong>Space+drag / Right-drag</strong> → Pan board</li>
                  <li><strong>Scroll / Pinch</strong> → Zoom 10%–400%</li>
                  <li><strong>P</strong> Pen • <strong>M</strong> Marker • <strong>S</strong> Shapes</li>
                  <li><strong>E</strong> Eraser • <strong>V</strong> Select • <strong>L</strong> Laser</li>
                  <li><strong>Ctrl+Z / Ctrl+Y</strong> → Undo / Redo</li>
                </ul>
              </div>
            )}
          </div>

          <button title="Collapse Top Bar" onClick={() => setCollapsed(true)} className={`${btnCls} hidden sm:flex`}>
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>
      </header>
    </>
  );
};
