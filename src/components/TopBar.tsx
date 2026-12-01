import React, { useState } from 'react';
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
  onCopyMarkdown,
  onCopyImage,
  onExportPNG,
  onExportPDF,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [menuOpen, setMenuOpen] = useState<'none' | 'theme' | 'note' | 'export'>('none');
  const isLight = BOARD_THEMES[themeId].isLight;

  const glassCls = isLight
    ? 'bg-white/85 border-zinc-200/90 text-zinc-800 shadow-zinc-900/10'
    : 'bg-zinc-950/80 border-white/12 text-zinc-100 shadow-black/70';

  const btnCls = `p-1.5 rounded-lg transition-colors flex items-center gap-1.5 text-xs font-medium ${
    isLight ? 'hover:bg-zinc-200/70' : 'hover:bg-white/10'
  }`;

  if (collapsed) {
    return (
      <div className="fixed top-3 left-1/2 -translate-x-1/2 z-40">
        <button
          onClick={() => setCollapsed(false)}
          className={`px-3 py-1.5 rounded-full border backdrop-blur-xl shadow-lg flex items-center gap-2 text-xs font-medium ${glassCls}`}
        >
          <span>{boardName}</span>
          <ChevronDown className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <header
      className={`fixed top-2 sm:top-3 left-2 sm:left-3 right-2 sm:right-3 z-40 h-11 px-2 sm:px-3 rounded-2xl border backdrop-blur-xl shadow-xl flex items-center justify-between gap-1 sm:gap-2 ${glassCls}`}
    >
      {/* Left: Sidebar + Title + Saved Badge */}
      <div className="flex items-center gap-1 sm:gap-2 min-w-0">
        <button title="Toggle Notebooks Sidebar" onClick={onToggleSidebar} className={btnCls}>
          <PanelLeft className="w-4 h-4" />
        </button>

        <input
          type="text"
          value={boardName}
          onChange={(e) => onRenameBoard(e.target.value)}
          className="bg-transparent text-xs sm:text-sm font-semibold outline-none w-20 sm:w-44 truncate px-1 sm:px-1.5 py-0.5 rounded hover:bg-white/5 focus:bg-white/10"
          style={{ fontFamily: "'Plus Jakarta Sans', Inter, sans-serif" }}
        />

        <span
          className={`hidden md:flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full ${
            isLight ? 'bg-emerald-500/10 text-emerald-700' : 'bg-emerald-500/15 text-emerald-400'
          }`}
        >
          <CheckCircle2 className="w-3 h-3" />
          {savedStatus === 'saving' ? 'Saving...' : 'Saved locally ✓'}
        </span>
      </div>

      {/* Center: Undo/Redo + Theme/Grid + Quick Add Note */}
      <div className="flex items-center gap-1">
        <button
          title="Undo (Ctrl+Z)"
          disabled={!canUndo}
          onClick={onUndo}
          className={`${btnCls} ${!canUndo ? 'opacity-30 pointer-events-none' : ''}`}
        >
          <Undo2 className="w-4 h-4" />
        </button>
        <button
          title="Redo (Ctrl+Y)"
          disabled={!canRedo}
          onClick={onRedo}
          className={`${btnCls} ${!canRedo ? 'opacity-30 pointer-events-none' : ''}`}
        >
          <Redo2 className="w-4 h-4" />
        </button>

        <div className={`w-px h-5 mx-1 ${isLight ? 'bg-zinc-300' : 'bg-white/12'}`} />

        {/* Theme & Grid Popover */}
        <div className="relative">
          <button
            title="Board Theme & Grid"
            onClick={() => setMenuOpen(menuOpen === 'theme' ? 'none' : 'theme')}
            className={btnCls}
          >
            <Palette className="w-4 h-4 text-cyan-400" />
            <span className="hidden sm:inline">Board</span>
          </button>

          {menuOpen === 'theme' && (
            <div
              className={`absolute left-0 top-10 w-60 p-3 rounded-2xl border backdrop-blur-2xl shadow-2xl space-y-3 ${glassCls}`}
            >
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider opacity-60 mb-1.5">
                  Visual Theme
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {(Object.keys(BOARD_THEMES) as ThemeId[]).map((tid) => {
                    const t = BOARD_THEMES[tid];
                    return (
                      <button
                        key={tid}
                        onClick={() => onChangeTheme(tid)}
                        className={`px-2 py-1.5 rounded-lg border text-[11px] font-medium flex items-center gap-1.5 ${
                          themeId === tid
                            ? 'border-cyan-400 ring-1 ring-cyan-400/50'
                            : isLight
                            ? 'border-zinc-200 hover:bg-zinc-100'
                            : 'border-white/10 hover:bg-white/5'
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-white/30 shrink-0"
                          style={{ backgroundColor: t.bg }}
                        />
                        <span className="truncate">{t.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider opacity-60 mb-1.5 flex items-center gap-1">
                  <Grid className="w-3 h-3" /> Background Grid
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      ['solid', 'Solid'],
                      ['dots', 'Dot Grid'],
                      ['graph', 'Graph Grid'],
                      ['ruled', 'Ruled Lines'],
                    ] as [GridStyle, string][]
                  ).map(([gid, label]) => (
                    <button
                      key={gid}
                      onClick={() => onChangeGrid(gid)}
                      className={`px-2 py-1.5 rounded-lg border text-[11px] font-medium ${
                        gridStyle === gid
                          ? 'border-cyan-400 bg-cyan-500/15 text-cyan-400'
                          : isLight
                          ? 'border-zinc-200 hover:bg-zinc-100'
                          : 'border-white/10 hover:bg-white/5'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* + Add Note */}
        <div className="relative">
          <button
            title="Add Note"
            onClick={() => setMenuOpen(menuOpen === 'note' ? 'none' : 'note')}
            className="px-2 sm:px-2.5 py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/35 text-cyan-400 text-xs font-semibold flex items-center gap-1 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Add Note</span>
          </button>

          {menuOpen === 'note' && (
            <div
              className={`absolute right-0 top-10 w-64 p-2 rounded-2xl border backdrop-blur-2xl shadow-2xl space-y-1 ${glassCls}`}
            >
              {(Object.keys(NOTE_THEMES) as NoteThemeId[]).map((ntid) => {
                const nt = NOTE_THEMES[ntid];
                return (
                  <button
                    key={ntid}
                    onClick={() => {
                      onAddNote(ntid);
                      setMenuOpen('none');
                    }}
                    className={`w-full px-2.5 py-2 rounded-xl flex items-center gap-2.5 text-left transition-colors ${
                      isLight ? 'hover:bg-zinc-100' : 'hover:bg-white/10'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full shrink-0"
                      style={{ backgroundColor: nt.accent, boxShadow: `0 0 8px ${nt.accent}` }}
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

      {/* Right: Copy & Export + Collapse */}
      <div className="flex items-center gap-1">
        <div className="relative">
          <button
            onClick={() => setMenuOpen(menuOpen === 'export' ? 'none' : 'export')}
            className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              isLight
                ? 'border-zinc-300 hover:bg-zinc-100'
                : 'border-white/15 hover:bg-white/10'
            }`}
          >
            <Share2 className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline">Copy & Export</span>
          </button>

          {menuOpen === 'export' && (
            <div
              className={`absolute right-0 top-10 w-64 p-2 rounded-2xl border backdrop-blur-2xl shadow-2xl space-y-1 ${glassCls}`}
            >
              <button
                onClick={() => {
                  onCopyMarkdown();
                  setMenuOpen('none');
                }}
                className={`w-full px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-2.5 ${
                  isLight ? 'hover:bg-zinc-100' : 'hover:bg-white/10'
                }`}
              >
                <ClipboardCopy className="w-4 h-4 text-cyan-400" />
                Copy Notes Text (Markdown)
              </button>
              <button
                onClick={() => {
                  onCopyImage();
                  setMenuOpen('none');
                }}
                className={`w-full px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-2.5 ${
                  isLight ? 'hover:bg-zinc-100' : 'hover:bg-white/10'
                }`}
              >
                <ImageIcon className="w-4 h-4 text-amber-400" />
                Copy Board as Image (PNG)
              </button>

              <div className={`h-px my-1 ${isLight ? 'bg-zinc-200' : 'bg-white/10'}`} />

              <button
                onClick={() => {
                  onExportPDF('dark');
                  setMenuOpen('none');
                }}
                className={`w-full px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-2.5 ${
                  isLight ? 'hover:bg-zinc-100' : 'hover:bg-white/10'
                }`}
              >
                <FileText className="w-4 h-4 text-violet-400" />
                Export PDF (Blackboard Dark)
              </button>
              <button
                onClick={() => {
                  onExportPDF('light');
                  setMenuOpen('none');
                }}
                className={`w-full px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-2.5 ${
                  isLight ? 'hover:bg-zinc-100' : 'hover:bg-white/10'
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
                  isLight ? 'hover:bg-zinc-100' : 'hover:bg-white/10'
                }`}
              >
                <Download className="w-4 h-4 text-pink-400" />
                Export High-Res PNG
              </button>
            </div>
          )}
        </div>

        <button
          title="Collapse Top Bar"
          onClick={() => setCollapsed(true)}
          className={btnCls}
        >
          <ChevronUp className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
