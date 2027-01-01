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
  SlidersHorizontal,
  Grid,
  HelpCircle,
  Trash2,
  ArrowLeft,
} from 'lucide-react';
import { BOARD_THEMES, NOTE_THEMES } from '../constants/themes';
import type { GridStyle, NoteThemeId, ThemeId } from '../types/board';

interface TopBarProps {
  boardName: string;
  themeId: ThemeId;
  gridStyle: GridStyle;
  zoom: number;
  canUndo: boolean;
  canRedo: boolean;
  savedStatus: 'saved' | 'saving';
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  onRenameBoard: (name: string) => void;
  onUndo: () => void;
  onRedo: () => void;
  onResetZoom: () => void;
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
  zoom,
  canUndo,
  canRedo,
  savedStatus,
  sidebarOpen,
  onToggleSidebar,
  onRenameBoard,
  onUndo,
  onRedo,
  onResetZoom,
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
  const dividerCls = isLight ? 'bg-slate-900/[0.08]' : 'bg-white/[0.08]';
  const iconHoverCls = isLight
    ? 'text-slate-600 hover:text-slate-950 hover:bg-slate-900/[0.05]'
    : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.07]';
  const menuItemCls = isLight
    ? 'hover:bg-slate-900/[0.05] text-slate-700 hover:text-slate-950'
    : 'hover:bg-white/[0.06] text-zinc-200 hover:text-white';

  const btnCls = `h-8 px-2 rounded-lg transition-colors flex items-center justify-center gap-1.5 text-xs font-medium active:scale-[0.97] ${iconHoverCls}`;
  const iconBtnCls = `w-8 h-8 rounded-lg transition-colors flex items-center justify-center active:scale-[0.97] ${iconHoverCls}`;

  if (collapsed) {
    return (
      <div className="fixed studio-safe-top left-1/2 -translate-x-1/2 z-40">
        <button
          onClick={() => setCollapsed(false)}
          className={`h-9 px-3 rounded-full border flex items-center gap-2 text-xs font-medium transition hover:opacity-95 ${glassCls}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#5290ff]" />
          <span className="max-w-[160px] truncate">{boardName}</span>
          <ChevronDown className="w-3.5 h-3.5 opacity-60" />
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
        className={`fixed studio-safe-top left-2.5 sm:left-3 right-2.5 sm:right-3 z-40 h-11 px-2 sm:px-2.5 rounded-xl border flex items-center justify-between gap-1.5 ${glassCls}`}
      >
        {/* Left: Board Switcher, Minimal Mark, Title, Save Indicator */}
        <div className="flex items-center gap-1 sm:gap-1.5 min-w-0">
          <button
            title="Boards & Notebooks"
            aria-label="Toggle boards sidebar"
            onClick={onToggleSidebar}
            className={`${iconBtnCls} ${
              sidebarOpen
                ? isLight
                  ? 'bg-[#5290ff]/12 text-[#3a75e0]'
                  : 'bg-[#5290ff]/16 text-[#7aaaff]'
                : ''
            }`}
          >
            <PanelLeft className="w-4 h-4" strokeWidth={1.75} />
          </button>

          <div className={`hidden sm:block w-px h-4 mx-0.5 ${dividerCls}`} />

          {/* Minimal Geometric Brand Mark */}
          <div
            className={`hidden sm:flex w-6 h-6 rounded-md items-center justify-center shrink-0 ${
              isLight ? 'bg-slate-900 text-white' : 'bg-white/[0.08] text-[#7aaaff]'
            }`}
            aria-hidden="true"
          >
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
              <rect x="2" y="2" width="5.5" height="5.5" rx="1.4" stroke="currentColor" strokeWidth="1.6" />
              <rect x="8.5" y="8.5" width="5.5" height="5.5" rx="1.4" fill="currentColor" opacity="0.85" />
              <path d="M9.5 4.75H12.25V7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.65" />
            </svg>
          </div>

          <input
            type="text"
            value={boardName}
            aria-label="Board title"
            onChange={(e) => onRenameBoard(e.target.value)}
            className={`bg-transparent text-[13px] font-medium tracking-[-0.01em] outline-none w-24 sm:w-40 md:w-48 truncate px-1.5 py-1 rounded-md transition-colors ${
              isLight
                ? 'text-slate-900 hover:bg-slate-900/[0.04] focus:bg-slate-900/[0.05]'
                : 'text-zinc-100 hover:bg-white/[0.05] focus:bg-white/[0.06]'
            }`}
          />

          <a
            href="https://my-website-profiles.vercel.app"
            target="_blank"
            rel="noreferrer"
            title="Return to Studio Hub"
            className={`hidden lg:inline-flex h-7 items-center gap-1 px-2 rounded-md border text-[11px] font-medium transition-colors shrink-0 ${isLight ? 'border-slate-900/10 text-slate-500 hover:text-slate-900 hover:bg-slate-900/5' : 'border-white/10 text-zinc-400 hover:text-zinc-100 hover:bg-white/5'}`}
          >
            <ArrowLeft className="w-3 h-3" />
            Hub
          </a>

          <span
            title={savedStatus === 'saving' ? 'Saving locally…' : 'Saved locally'}
            className="hidden md:flex items-center gap-1.5 pl-1 pr-1 text-[11px] opacity-55 shrink-0"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                savedStatus === 'saving' ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400'
              }`}
            />
            <span className="hidden lg:inline">{savedStatus === 'saving' ? 'Saving' : 'Saved'}</span>
          </span>
        </div>

        {/* Center: Undo / Redo */}
        <div className="hidden sm:flex items-center gap-0.5">
          <button
            title="Undo (Ctrl+Z)"
            aria-label="Undo"
            disabled={!canUndo}
            onClick={onUndo}
            className={`${iconBtnCls} ${!canUndo ? 'opacity-28 pointer-events-none' : ''}`}
          >
            <Undo2 className="w-[15px] h-[15px]" strokeWidth={1.75} />
          </button>
          <button
            title="Redo (Ctrl+Y)"
            aria-label="Redo"
            disabled={!canRedo}
            onClick={onRedo}
            className={`${iconBtnCls} ${!canRedo ? 'opacity-28 pointer-events-none' : ''}`}
          >
            <Redo2 className="w-[15px] h-[15px]" strokeWidth={1.75} />
          </button>
        </div>

        {/* Right: Mobile Undo/Redo, Zoom, Theme/Grid, +Note, Export, Help, Collapse */}
        <div className="flex items-center gap-1">
          <div className="flex sm:hidden items-center">
            <button
              title="Undo"
              aria-label="Undo"
              disabled={!canUndo}
              onClick={onUndo}
              className={`${iconBtnCls} !w-7 !h-7 ${!canUndo ? 'opacity-28 pointer-events-none' : ''}`}
            >
              <Undo2 className="w-3.5 h-3.5" strokeWidth={1.75} />
            </button>
            <button
              title="Redo"
              aria-label="Redo"
              disabled={!canRedo}
              onClick={onRedo}
              className={`${iconBtnCls} !w-7 !h-7 ${!canRedo ? 'opacity-28 pointer-events-none' : ''}`}
            >
              <Redo2 className="w-3.5 h-3.5" strokeWidth={1.75} />
            </button>
          </div>

          <button
            title="Reset zoom to 100%"
            onClick={onResetZoom}
            className={`hidden lg:flex h-8 px-2 rounded-lg items-center font-mono text-[11px] tabular-nums transition-colors ${iconHoverCls}`}
          >
            {Math.round(zoom * 100)}%
          </button>

          {/* Theme & Grid Popover */}
          <div className="relative">
            <button
              title="Canvas theme & grid"
              aria-label="Canvas theme and grid"
              onClick={() => setMenuOpen(menuOpen === 'theme' ? 'none' : 'theme')}
              className={`${iconBtnCls} ${
                menuOpen === 'theme'
                  ? isLight
                    ? 'bg-slate-900/[0.07] text-slate-950'
                    : 'bg-white/[0.1] text-white'
                  : ''
              }`}
            >
              <SlidersHorizontal className="w-[15px] h-[15px]" strokeWidth={1.75} />
            </button>

            {menuOpen === 'theme' && (
              <div
                className={`studio-pop absolute right-0 top-10 w-60 p-3 rounded-xl border space-y-3 ${glassCls}`}
              >
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] opacity-50 mb-1.5 px-0.5">
                    Canvas
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {(Object.keys(BOARD_THEMES) as ThemeId[]).map((tid) => {
                      const t = BOARD_THEMES[tid];
                      const active = themeId === tid;
                      return (
                        <button
                          key={tid}
                          onClick={() => onChangeTheme(tid)}
                          className={`px-2 py-1.5 rounded-lg border text-[11px] font-medium flex items-center gap-2 transition-colors ${
                            active
                              ? 'border-[#5290ff]/60 bg-[#5290ff]/12 text-[#5290ff]'
                              : isLight
                              ? 'border-transparent hover:bg-slate-900/[0.04] text-slate-700'
                              : 'border-transparent hover:bg-white/[0.06] text-zinc-300'
                          }`}
                        >
                          <span
                            className={`w-3 h-3 rounded-full shrink-0 border ${
                              t.isLight ? 'border-slate-300' : 'border-white/20'
                            }`}
                            style={{ backgroundColor: t.bg }}
                          />
                          <span className="truncate">{t.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] opacity-50 mb-1.5 px-0.5 flex items-center gap-1">
                    <Grid className="w-3 h-3" /> Grid
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {(
                      [
                        ['solid', 'Plain'],
                        ['dots', 'Dots'],
                        ['graph', 'Graph'],
                        ['ruled', 'Ruled'],
                      ] as [GridStyle, string][]
                    ).map(([gid, label]) => (
                      <button
                        key={gid}
                        onClick={() => onChangeGrid(gid)}
                        className={`px-2 py-1.5 rounded-lg border text-[11px] font-medium transition-colors ${
                          gridStyle === gid
                            ? 'border-[#5290ff]/60 bg-[#5290ff]/12 text-[#5290ff]'
                            : isLight
                            ? 'border-transparent hover:bg-slate-900/[0.04] text-slate-700'
                            : 'border-transparent hover:bg-white/[0.06] text-zinc-300'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={`pt-2 border-t ${isLight ? 'border-slate-900/[0.08]' : 'border-white/[0.08]'}`}>
                  <button
                    onClick={() => {
                      setMenuOpen('none');
                      onClearBoard();
                    }}
                    className={`w-full py-1.5 px-2 rounded-lg text-[11px] font-medium flex items-center justify-center gap-1.5 transition-colors ${
                      isLight
                        ? 'text-rose-600 hover:bg-rose-500/[0.08]'
                        : 'text-rose-400 hover:bg-rose-500/[0.12]'
                    }`}
                  >
                    <Trash2 className="w-3.5 h-3.5" strokeWidth={1.75} /> Clear board
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* + Note Split Action */}
          <div className="relative flex items-center">
            <button
              title="New Note (or double-click canvas)"
              onClick={() => {
                onAddNote('cyan');
                setMenuOpen('none');
              }}
              className="h-8 pl-2.5 pr-2 rounded-l-lg bg-[#5290ff] hover:bg-[#649cff] text-white text-xs font-medium flex items-center gap-1 transition-colors active:scale-[0.98]"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={2.25} />
              <span className="hidden sm:inline">Note</span>
            </button>
            <button
              title="Pick note color"
              aria-label="Pick note color"
              onClick={() => setMenuOpen(menuOpen === 'note' ? 'none' : 'note')}
              className="h-8 px-1.5 rounded-r-lg bg-[#5290ff] hover:bg-[#649cff] text-white/90 border-l border-white/20 transition-colors flex items-center"
            >
              <ChevronDown className="w-3 h-3" />
            </button>

            {menuOpen === 'note' && (
              <div className={`studio-pop absolute right-0 top-10 w-56 p-1.5 rounded-xl border space-y-0.5 ${glassCls}`}>
                {(Object.keys(NOTE_THEMES) as NoteThemeId[]).map((ntid) => {
                  const nt = NOTE_THEMES[ntid];
                  return (
                    <button
                      key={ntid}
                      onClick={() => {
                        onAddNote(ntid);
                        setMenuOpen('none');
                      }}
                      className={`w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2.5 text-left transition-colors ${menuItemCls}`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: nt.accent }}
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-medium leading-tight">{nt.label}</div>
                        <div className="text-[10px] opacity-55 truncate">{nt.role}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className={`hidden sm:block w-px h-4 mx-0.5 ${dividerCls}`} />

          {/* Export Menu */}
          <div className="relative">
            <button
              title="Export & copy"
              aria-label="Export and copy"
              onClick={() => setMenuOpen(menuOpen === 'export' ? 'none' : 'export')}
              className={`${btnCls} ${
                menuOpen === 'export'
                  ? isLight
                    ? 'bg-slate-900/[0.07] text-slate-950'
                    : 'bg-white/[0.1] text-white'
                  : ''
              }`}
            >
              <Share2 className="w-[15px] h-[15px]" strokeWidth={1.75} />
              <span className="hidden md:inline">Export</span>
            </button>

            {menuOpen === 'export' && (
              <div className={`studio-pop absolute right-0 top-10 w-56 p-1.5 rounded-xl border space-y-0.5 ${glassCls}`}>
                <button
                  onClick={() => {
                    onCopyMarkdown();
                    setMenuOpen('none');
                  }}
                  className={`w-full px-2.5 py-2 rounded-lg text-xs font-medium flex items-center gap-2.5 transition-colors ${menuItemCls}`}
                >
                  <ClipboardCopy className="w-3.5 h-3.5 opacity-70" strokeWidth={1.75} />
                  Copy notes (Markdown)
                </button>
                <button
                  onClick={() => {
                    onCopyImage();
                    setMenuOpen('none');
                  }}
                  className={`w-full px-2.5 py-2 rounded-lg text-xs font-medium flex items-center gap-2.5 transition-colors ${menuItemCls}`}
                >
                  <ImageIcon className="w-3.5 h-3.5 opacity-70" strokeWidth={1.75} />
                  Copy board image
                </button>

                <div className={`h-px my-1 ${dividerCls}`} />

                <button
                  onClick={() => {
                    onExportPDF('dark');
                    setMenuOpen('none');
                  }}
                  className={`w-full px-2.5 py-2 rounded-lg text-xs font-medium flex items-center gap-2.5 transition-colors ${menuItemCls}`}
                >
                  <FileText className="w-3.5 h-3.5 opacity-70" strokeWidth={1.75} />
                  Export PDF (Dark)
                </button>
                <button
                  onClick={() => {
                    onExportPDF('light');
                    setMenuOpen('none');
                  }}
                  className={`w-full px-2.5 py-2 rounded-lg text-xs font-medium flex items-center gap-2.5 transition-colors ${menuItemCls}`}
                >
                  <FileText className="w-3.5 h-3.5 opacity-70" strokeWidth={1.75} />
                  Export PDF (Light)
                </button>
                <button
                  onClick={() => {
                    onExportPNG();
                    setMenuOpen('none');
                  }}
                  className={`w-full px-2.5 py-2 rounded-lg text-xs font-medium flex items-center gap-2.5 transition-colors ${menuItemCls}`}
                >
                  <Download className="w-3.5 h-3.5 opacity-70" strokeWidth={1.75} />
                  Download PNG (2×)
                </button>
              </div>
            )}
          </div>

          {/* Shortcuts Popover */}
          <div className="relative">
            <button
              title="Keyboard shortcuts"
              aria-label="Keyboard shortcuts"
              onClick={() => setMenuOpen(menuOpen === 'help' ? 'none' : 'help')}
              className={iconBtnCls}
            >
              <HelpCircle className="w-[15px] h-[15px]" strokeWidth={1.75} />
            </button>

            {menuOpen === 'help' && (
              <div className={`studio-pop absolute right-0 top-10 w-64 p-3.5 rounded-xl border space-y-2.5 text-xs ${glassCls}`}>
                <div className="text-[11px] font-semibold uppercase tracking-[0.07em] opacity-55">
                  Shortcuts
                </div>
                <div className="space-y-1.5 text-[11px]">
                  {[
                    ['New note', 'Double-click'],
                    ['Pan canvas', 'Space + Drag'],
                    ['Zoom', 'Scroll / Pinch'],
                    ['Tools', 'V T P M S E H L'],
                    ['Undo / Redo', 'Ctrl+Z / Ctrl+Y'],
                    ['Duplicate', 'Ctrl+D'],
                    ['Delete selection', 'Del'],
                  ].map(([label, kbd]) => (
                    <div key={label} className="flex items-center justify-between gap-2">
                      <span className="opacity-75">{label}</span>
                      <kbd
                        className={`px-1.5 py-0.5 rounded text-[10px] font-mono border ${
                          isLight
                            ? 'bg-slate-100 border-slate-200 text-slate-700'
                            : 'bg-white/[0.06] border-white/[0.08] text-zinc-300'
                        }`}
                      >
                        {kbd}
                      </kbd>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            title="Hide top bar"
            aria-label="Hide top bar"
            onClick={() => setCollapsed(true)}
            className={`${iconBtnCls} hidden sm:flex`}
          >
            <ChevronUp className="w-[15px] h-[15px]" strokeWidth={1.75} />
          </button>
        </div>
      </header>
    </>
  );
};
