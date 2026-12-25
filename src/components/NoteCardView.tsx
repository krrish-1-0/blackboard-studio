import React, { useEffect, useRef, useState } from 'react';
import { Copy, Trash2, ArrowUpToLine, ArrowDownToLine, GripHorizontal } from 'lucide-react';
import { NOTE_THEMES } from '../constants/themes';
import type { NoteCard, NoteThemeId, ToolId } from '../types/board';

interface NoteCardViewProps {
  note: NoteCard;
  zoom: number;
  isLightBoard: boolean;
  isSelected: boolean;
  isEditing: boolean;
  activeTool: ToolId;
  onSelect: (id: string, additive: boolean) => void;
  onStartEdit: (id: string) => void;
  onEndEdit: () => void;
  onChange: (id: string, patch: Partial<NoteCard>, pushHistory?: boolean) => void;
  onDragMove: (id: string, dx: number, dy: number) => void;
  onDragEnd: () => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
  onBringToFront: (id: string) => void;
  onSendToBack: (id: string) => void;
}

export const NoteCardView: React.FC<NoteCardViewProps> = ({
  note,
  zoom,
  isLightBoard,
  isSelected,
  isEditing,
  activeTool,
  onSelect,
  onStartEdit,
  onEndEdit,
  onChange,
  onDragMove,
  onDragEnd,
  onDuplicate,
  onDelete,
  onBringToFront,
  onSendToBack,
}) => {
  const theme = NOTE_THEMES[note.theme];
  const editorRef = useRef<HTMLDivElement>(null);
  const [showColors, setShowColors] = useState(false);

  // Sync external HTML changes (e.g. Undo/Redo) when not actively typing
  useEffect(() => {
    if (editorRef.current && document.activeElement !== editorRef.current) {
      if (editorRef.current.innerHTML !== note.contentHtml) {
        editorRef.current.innerHTML = note.contentHtml;
      }
    }
  }, [note.contentHtml]);

  const isDrawingTool =
    activeTool === 'pen' ||
    activeTool === 'highlighter' ||
    activeTool === 'shape' ||
    activeTool === 'eraser' ||
    activeTool === 'laser' ||
    activeTool === 'hand';

  const handleHeaderPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest('button, input')) return;
    e.stopPropagation();

    onSelect(note.id, e.shiftKey);

    let lastX = e.clientX;
    let lastY = e.clientY;

    const onMove = (ev: PointerEvent) => {
      const dx = (ev.clientX - lastX) / zoom;
      const dy = (ev.clientY - lastY) / zoom;
      lastX = ev.clientX;
      lastY = ev.clientY;
      onDragMove(note.id, dx, dy);
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      onDragEnd();
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const handleResizePointerDown = (e: React.PointerEvent) => {
    e.stopPropagation();
    e.preventDefault();

    const startX = e.clientX;
    const startY = e.clientY;
    const startW = note.width;
    const startH = note.height;

    const onMove = (ev: PointerEvent) => {
      const dw = (ev.clientX - startX) / zoom;
      const dh = (ev.clientY - startY) / zoom;
      onChange(
        note.id,
        {
          width: Math.max(220, Math.round(startW + dw)),
          height: Math.max(140, Math.round(startH + dh)),
        },
        false
      );
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      onDragEnd();
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const handleBodyClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const target = e.target as HTMLElement;
    if (target.tagName === 'INPUT' && (target as HTMLInputElement).type === 'checkbox') {
      const cb = target as HTMLInputElement;
      if (cb.checked) cb.setAttribute('checked', 'checked');
      else cb.removeAttribute('checked');
      if (editorRef.current) {
        onChange(note.id, { contentHtml: editorRef.current.innerHTML, updatedAt: Date.now() }, true);
      }
      return;
    }
    if (!isEditing) {
      onSelect(note.id, e.shiftKey);
      onStartEdit(note.id);
    }
  };

  const syncHtml = () => {
    if (!editorRef.current) return;
    onChange(note.id, { contentHtml: editorRef.current.innerHTML, updatedAt: Date.now() }, false);
  };

  const subtleBorder = isLightBoard ? 'rgba(15, 23, 42, 0.09)' : 'rgba(255, 255, 255, 0.08)';
  const actionHover = isLightBoard ? 'hover:bg-slate-900/[0.06]' : 'hover:bg-white/[0.08]';

  return (
    <div
      data-note-id={note.id}
      onPointerDown={(e) => {
        if (!isDrawingTool) e.stopPropagation();
      }}
      style={{
        position: 'absolute',
        left: note.x,
        top: note.y,
        width: note.width,
        height: note.height,
        zIndex: note.zIndex,
        backgroundColor: isLightBoard ? theme.lightBg : theme.darkBg,
        borderColor: isSelected ? theme.accent : subtleBorder,
        boxShadow: isSelected
          ? `0 0 0 1px ${theme.accent}, 0 14px 36px -14px rgba(0,0,0,${isLightBoard ? '0.16' : '0.68'})`
          : isLightBoard
          ? '0 8px 24px -12px rgba(15, 23, 42, 0.1), 0 1px 2px rgba(15, 23, 42, 0.04)'
          : '0 10px 28px -12px rgba(0, 0, 0, 0.55), 0 1px 0 rgba(255,255,255,0.03) inset',
        pointerEvents: isDrawingTool ? 'none' : 'auto',
      }}
      className={`group rounded-xl border backdrop-blur-md flex flex-col transition-shadow duration-150 ${
        isLightBoard ? 'text-slate-900' : 'text-zinc-100'
      }`}
    >
      {/* Slim Calm Header */}
      <div
        onPointerDown={handleHeaderPointerDown}
        style={{
          backgroundColor: isLightBoard ? theme.headerBgLight : theme.headerBgDark,
          borderBottom: `1px solid ${subtleBorder}`,
          touchAction: 'none',
        }}
        className="px-3 py-2 rounded-t-xl flex items-center gap-2 cursor-grab active:cursor-grabbing shrink-0"
      >
        <GripHorizontal className="w-3.5 h-3.5 shrink-0 opacity-30 group-hover:opacity-60 transition-opacity" />

        {/* Semantic Color Picker Dot */}
        <div className="relative flex items-center shrink-0">
          <button
            title={`Color: ${theme.label} (${theme.role})`}
            onClick={(e) => {
              e.stopPropagation();
              setShowColors((v) => !v);
            }}
            className="w-2.5 h-2.5 rounded-full hover:scale-125 transition-transform"
            style={{ backgroundColor: theme.accent }}
          />
          {showColors && (
            <div
              onPointerDown={(e) => e.stopPropagation()}
              className={`studio-pop absolute left-0 top-5 z-50 p-1.5 rounded-lg border flex gap-1.5 ${
                isLightBoard ? 'studio-glass-light' : 'studio-glass-dark'
              }`}
            >
              {(Object.keys(NOTE_THEMES) as NoteThemeId[]).map((tid) => (
                <button
                  key={tid}
                  title={`${NOTE_THEMES[tid].label} — ${NOTE_THEMES[tid].role}`}
                  onClick={() => {
                    onChange(note.id, { theme: tid, updatedAt: Date.now() }, true);
                    setShowColors(false);
                  }}
                  className={`w-3.5 h-3.5 rounded-full transition-transform hover:scale-115 ${
                    note.theme === tid
                      ? 'ring-2 ring-[#5290ff] ring-offset-1 ' +
                        (isLightBoard ? 'ring-offset-white' : 'ring-offset-[#14161c]')
                      : ''
                  }`}
                  style={{ backgroundColor: NOTE_THEMES[tid].accent }}
                />
              ))}
            </div>
          )}
        </div>

        <input
          type="text"
          value={note.title}
          placeholder="Untitled note"
          onChange={(e) => onChange(note.id, { title: e.target.value, updatedAt: Date.now() }, false)}
          onFocus={() => onStartEdit(note.id)}
          onBlur={() => onEndEdit()}
          className={`flex-1 min-w-0 bg-transparent text-xs font-semibold tracking-[-0.01em] outline-none truncate ${
            isLightBoard
              ? 'text-slate-900 placeholder:text-slate-400'
              : 'text-zinc-100 placeholder:text-zinc-500'
          }`}
          style={{ fontFamily: "'Plus Jakarta Sans', Inter, sans-serif" }}
        />

        {/* Quiet Hover Actions */}
        <div
          className={`flex items-center gap-0.5 transition-opacity ${
            isSelected ? 'opacity-75' : 'opacity-50 sm:opacity-0 sm:group-hover:opacity-75'
          } hover:!opacity-100`}
        >
          <button
            title="Bring to front"
            onClick={(e) => {
              e.stopPropagation();
              onBringToFront(note.id);
            }}
            className={`p-1 rounded-md transition-colors ${actionHover}`}
          >
            <ArrowUpToLine className="w-3 h-3" />
          </button>
          <button
            title="Send to back"
            onClick={(e) => {
              e.stopPropagation();
              onSendToBack(note.id);
            }}
            className={`p-1 rounded-md transition-colors ${actionHover}`}
          >
            <ArrowDownToLine className="w-3 h-3" />
          </button>
          <button
            title="Duplicate note"
            onClick={(e) => {
              e.stopPropagation();
              onDuplicate(note.id);
            }}
            className={`p-1 rounded-md transition-colors ${actionHover}`}
          >
            <Copy className="w-3 h-3" />
          </button>
          <button
            title="Delete note"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(note.id);
            }}
            className="p-1 rounded-md transition-colors hover:bg-rose-500/15 hover:text-rose-400"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Rich Text Editable Body */}
      <div
        ref={editorRef}
        contentEditable={!isDrawingTool}
        suppressContentEditableWarning
        onClick={handleBodyClick}
        onFocus={() => onStartEdit(note.id)}
        onInput={syncHtml}
        onBlur={() => {
          syncHtml();
          onEndEdit();
        }}
        onKeyDown={(e) => {
          e.stopPropagation();
        }}
        className={`note-editor flex-1 p-3.5 text-[13px] leading-relaxed overflow-y-auto outline-none select-text cursor-text ${
          isLightBoard ? 'note-editor-light' : 'note-editor-dark'
        }`}
      />

      {/* Subtle Resize Handle */}
      {!isDrawingTool && (
        <div
          onPointerDown={handleResizePointerDown}
          title="Drag to resize"
          style={{ touchAction: 'none' }}
          className="absolute right-0 bottom-0 w-6 h-6 sm:w-4 sm:h-4 cursor-nwse-resize flex items-end justify-end p-1 opacity-0 group-hover:opacity-60 hover:!opacity-100 transition-opacity"
        >
          <div
            className="w-2 h-2 border-r-[1.5px] border-b-[1.5px] rounded-br-[2px]"
            style={{ borderColor: isSelected ? theme.accent : isLightBoard ? '#94a3b8' : '#71717a' }}
          />
        </div>
      )}
    </div>
  );
};
