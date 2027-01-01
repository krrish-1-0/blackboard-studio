import React, { useEffect, useRef, useState } from 'react';
import {
  Plus,
  Search,
  Copy,
  Trash2,
  Download,
  Upload,
  X,
  Edit3,
  Check,
} from 'lucide-react';
import { BOARD_TAG_COLORS } from '../constants/themes';
import type { Board } from '../types/board';

interface BoardSidebarProps {
  open: boolean;
  isLight: boolean;
  boards: Board[];
  activeBoardId: string;
  onClose: () => void;
  onSelectBoard: (id: string) => void;
  onCreateBoard: () => void;
  onRenameBoard: (id: string, name: string) => void;
  onTagBoard: (id: string, color: string) => void;
  onDuplicateBoard: (id: string) => void;
  onDeleteBoard: (id: string) => void;
  onExportJSON: () => void;
  onImportJSON: (file: File) => void;
}

export const BoardSidebar: React.FC<BoardSidebarProps> = ({
  open,
  isLight,
  boards,
  activeBoardId,
  onClose,
  onSelectBoard,
  onCreateBoard,
  onRenameBoard,
  onTagBoard,
  onDuplicateBoard,
  onDeleteBoard,
  onExportJSON,
  onImportJSON,
}) => {
  const [query, setQuery] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftName, setDraftName] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !editingId) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, editingId, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const filtered = q
    ? boards.filter(
        (b) =>
          b.name.toLowerCase().includes(q) ||
          b.notes.some(
            (n) =>
              n.title.toLowerCase().includes(q) ||
              n.contentHtml.toLowerCase().includes(q)
          )
      )
    : boards;

  const startRename = (b: Board) => {
    setEditingId(b.id);
    setDraftName(b.name);
  };

  const commitRename = (id: string) => {
    if (draftName.trim()) onRenameBoard(id, draftName.trim());
    setEditingId(null);
  };

  const dividerCls = isLight ? 'border-slate-900/[0.08]' : 'border-white/[0.08]';
  const subtleBtnCls = isLight
    ? 'text-slate-500 hover:text-slate-900 hover:bg-slate-900/[0.05]'
    : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.07]';

  return (
    <aside
      aria-label="Boards"
      className={`studio-slide-left fixed left-2.5 sm:left-3 top-[62px] bottom-3 w-[calc(100vw-20px)] sm:w-[272px] z-50 rounded-2xl border flex flex-col overflow-hidden ${
        isLight ? 'studio-glass-light' : 'studio-glass-dark'
      }`}
    >
      {/* Header */}
      <div className={`px-3.5 py-2.5 border-b flex items-center justify-between ${dividerCls}`}>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold tracking-[-0.01em]">Boards</span>
          <span className="text-[10px] font-mono opacity-45">{boards.length}</span>
        </div>
        <button
          onClick={onClose}
          aria-label="Close boards sidebar"
          className={`w-6 h-6 rounded-md flex items-center justify-center transition-colors ${subtleBtnCls}`}
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Search + New Board */}
      <div className="p-2.5 space-y-2">
        <div
          className={`h-8 flex items-center gap-2 px-2.5 rounded-lg border text-xs ${
            isLight
              ? 'bg-slate-900/[0.03] border-slate-900/[0.07] text-slate-800'
              : 'bg-white/[0.03] border-white/[0.07] text-zinc-200'
          }`}
        >
          <Search className="w-3.5 h-3.5 opacity-40 shrink-0" strokeWidth={1.75} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search boards & notes…"
            className="bg-transparent outline-none flex-1 min-w-0 placeholder:opacity-45"
          />
        </div>

        <button
          onClick={onCreateBoard}
          className="w-full h-8 px-3 rounded-lg bg-[#5290ff] hover:bg-[#649cff] text-white text-xs font-medium flex items-center justify-center gap-1.5 transition-colors active:scale-[0.98]"
        >
          <Plus className="w-3.5 h-3.5" strokeWidth={2.25} /> New board
        </button>
      </div>

      {/* Board List */}
      <div className="flex-1 overflow-y-auto px-2 pb-2 space-y-0.5">
        {filtered.length === 0 && (
          <div className="px-3 py-6 text-center text-xs opacity-45">No matching boards</div>
        )}
        {filtered.map((b) => {
          const isActive = b.id === activeBoardId;
          return (
            <div
              key={b.id}
              onClick={() => onSelectBoard(b.id)}
              className={`group px-2.5 py-2 rounded-lg cursor-pointer transition-colors ${
                isActive
                  ? isLight
                    ? 'bg-[#5290ff]/10 text-slate-950'
                    : 'bg-[#5290ff]/14 text-white'
                  : isLight
                  ? 'hover:bg-slate-900/[0.04] text-slate-700'
                  : 'hover:bg-white/[0.05] text-zinc-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <button
                  title="Cycle color tag"
                  onClick={(e) => {
                    e.stopPropagation();
                    const idx = BOARD_TAG_COLORS.indexOf(b.tagColor);
                    onTagBoard(b.id, BOARD_TAG_COLORS[(idx + 1) % BOARD_TAG_COLORS.length]);
                  }}
                  className="w-2.5 h-2.5 rounded-full shrink-0 hover:scale-125 transition-transform"
                  style={{ backgroundColor: b.tagColor }}
                />

                {editingId === b.id ? (
                  <div className="flex-1 flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                    <input
                      autoFocus
                      value={draftName}
                      onChange={(e) => setDraftName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') commitRename(b.id);
                        if (e.key === 'Escape') setEditingId(null);
                      }}
                      className={`flex-1 min-w-0 text-xs px-1.5 py-0.5 rounded outline-none border ${
                        isLight ? 'bg-white border-slate-300' : 'bg-zinc-900 border-white/20'
                      }`}
                    />
                    <button
                      onClick={() => commitRename(b.id)}
                      className="p-1 text-emerald-500 hover:bg-emerald-500/15 rounded"
                    >
                      <Check className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <span className="flex-1 text-xs font-medium truncate">{b.name}</span>
                )}

                <div className="flex items-center gap-0.5 opacity-60 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                  <button
                    title="Rename"
                    onClick={(e) => {
                      e.stopPropagation();
                      startRename(b);
                    }}
                    className={`p-1 rounded ${subtleBtnCls}`}
                  >
                    <Edit3 className="w-3 h-3" />
                  </button>
                  <button
                    title="Duplicate"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDuplicateBoard(b.id);
                    }}
                    className={`p-1 rounded ${subtleBtnCls}`}
                  >
                    <Copy className="w-3 h-3" />
                  </button>
                  {boards.length > 1 && (
                    confirmDeleteId === b.id ? (
                      <button
                        title="Confirm delete"
                        onClick={(e) => {
                          e.stopPropagation();
                          setConfirmDeleteId(null);
                          onDeleteBoard(b.id);
                        }}
                        onBlur={() => setConfirmDeleteId(null)}
                        className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-rose-500 text-white hover:bg-rose-600 transition-colors"
                      >
                        Delete?
                      </button>
                    ) : (
                      <button
                        title="Delete board"
                        onClick={(e) => {
                          e.stopPropagation();
                          setConfirmDeleteId(b.id);
                        }}
                        className={`p-1 rounded transition-colors ${
                          isLight
                            ? 'hover:bg-rose-500/12 hover:text-rose-600'
                            : 'hover:bg-rose-500/15 hover:text-rose-400'
                        }`}
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )
                  )}
                </div>
              </div>
              <div className="mt-1 pl-[18px] text-[10px] opacity-45 flex items-center gap-1.5 font-mono">
                <span>{b.notes.length} note{b.notes.length === 1 ? '' : 's'}</span>
                <span>·</span>
                <span>{b.elements.length} el</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Offline Backup Footer */}
      <div className={`p-2.5 border-t grid grid-cols-2 gap-1.5 ${dividerCls}`}>
        <button
          onClick={onExportJSON}
          className={`h-8 px-2 rounded-lg text-[11px] font-medium flex items-center justify-center gap-1.5 border transition-colors ${
            isLight
              ? 'border-slate-900/[0.08] hover:bg-slate-900/[0.04] text-slate-700'
              : 'border-white/[0.08] hover:bg-white/[0.05] text-zinc-300'
          }`}
        >
          <Download className="w-3.5 h-3.5 opacity-65" strokeWidth={1.75} /> Backup
        </button>
        <button
          onClick={() => fileInputRef.current?.click()}
          className={`h-8 px-2 rounded-lg text-[11px] font-medium flex items-center justify-center gap-1.5 border transition-colors ${
            isLight
              ? 'border-slate-900/[0.08] hover:bg-slate-900/[0.04] text-slate-700'
              : 'border-white/[0.08] hover:bg-white/[0.05] text-zinc-300'
          }`}
        >
          <Upload className="w-3.5 h-3.5 opacity-65" strokeWidth={1.75} /> Restore
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onImportJSON(file);
            e.target.value = '';
          }}
        />
      </div>
    </aside>
  );
};
