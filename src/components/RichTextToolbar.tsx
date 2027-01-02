import React from 'react';
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  List,
  ListOrdered,
  CheckSquare,
  Code,
  MessageSquareQuote,
  Highlighter,
  Heading1,
  Heading2,
  Heading3,
  Eraser,
} from 'lucide-react';
import { TEXT_HIGHLIGHT_COLORS } from '../constants/themes';

interface RichTextToolbarProps {
  isLight: boolean;
  onSyncNote: () => void;
}

export const RichTextToolbar: React.FC<RichTextToolbarProps> = ({ isLight, onSyncNote }) => {
  const exec = (cmd: string, value?: string) => {
    document.execCommand(cmd, false, value);
    onSyncNote();
  };

  const insertHtml = (html: string) => {
    document.execCommand('insertHTML', false, html);
    onSyncNote();
  };

  const insertChecklist = () => {
    insertHtml(
      `<div class="checklist-item"><input type="checkbox" aria-label="Checklist item" /> <span>To-do item</span></div><p><br></p>`
    );
  };

  const insertCallout = () => {
    insertHtml(`<div class="callout-box"><strong>Note:</strong> Key takeaway here…</div><p><br></p>`);
  };

  const insertCodeSnippet = () => {
    const sel = window.getSelection()?.toString();
    if (sel && sel.trim().length > 0) {
      insertHtml(`<span class="code-inline">${sel}</span>&nbsp;`);
    } else {
      insertHtml(`<span class="code-inline">code()</span>&nbsp;`);
    }
  };

  const applyHighlight = (bgColor: string) => {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return;
    document.execCommand('hiliteColor', false, bgColor);
    onSyncNote();
  };

  const btnCls = `w-7 h-7 rounded-lg transition-colors flex items-center justify-center shrink-0 ${
    isLight
      ? 'text-slate-600 hover:bg-slate-900/[0.06] hover:text-slate-950'
      : 'text-zinc-400 hover:bg-white/[0.08] hover:text-zinc-100'
  }`;

  const divCls = `w-px h-4 mx-0.5 shrink-0 ${isLight ? 'bg-slate-900/[0.08]' : 'bg-white/[0.08]'}`;

  return (
    <div
      onMouseDown={(e) => e.preventDefault()}
      className={`studio-pop fixed top-[60px] left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-20px)] overflow-x-auto no-scrollbar flex items-center gap-0.5 px-2 py-1 rounded-xl border ${
        isLight ? 'studio-glass-light' : 'studio-glass-dark'
      }`}
    >
      <button title="Heading 1" className={btnCls} onClick={() => exec('formatBlock', 'H1')}>
        <Heading1 className="w-3.5 h-3.5" strokeWidth={1.75} />
      </button>
      <button title="Heading 2" className={btnCls} onClick={() => exec('formatBlock', 'H2')}>
        <Heading2 className="w-3.5 h-3.5" strokeWidth={1.75} />
      </button>
      <button title="Heading 3" className={btnCls} onClick={() => exec('formatBlock', 'H3')}>
        <Heading3 className="w-3.5 h-3.5" strokeWidth={1.75} />
      </button>

      <div className={divCls} />

      <button title="Bold (Ctrl+B)" className={btnCls} onClick={() => exec('bold')}>
        <Bold className="w-3.5 h-3.5" strokeWidth={1.75} />
      </button>
      <button title="Italic (Ctrl+I)" className={btnCls} onClick={() => exec('italic')}>
        <Italic className="w-3.5 h-3.5" strokeWidth={1.75} />
      </button>
      <button title="Underline (Ctrl+U)" className={btnCls} onClick={() => exec('underline')}>
        <Underline className="w-3.5 h-3.5" strokeWidth={1.75} />
      </button>
      <button title="Strikethrough" className={btnCls} onClick={() => exec('strikeThrough')}>
        <Strikethrough className="w-3.5 h-3.5" strokeWidth={1.75} />
      </button>

      <div className={divCls} />

      <button title="Bullet list" className={btnCls} onClick={() => exec('insertUnorderedList')}>
        <List className="w-3.5 h-3.5" strokeWidth={1.75} />
      </button>
      <button title="Numbered list" className={btnCls} onClick={() => exec('insertOrderedList')}>
        <ListOrdered className="w-3.5 h-3.5" strokeWidth={1.75} />
      </button>
      <button title="Checklist" className={btnCls} onClick={insertChecklist}>
        <CheckSquare className="w-3.5 h-3.5" strokeWidth={1.75} />
      </button>

      <div className={divCls} />

      <button title="Callout" className={btnCls} onClick={insertCallout}>
        <MessageSquareQuote className="w-3.5 h-3.5" strokeWidth={1.75} />
      </button>
      <button title="Inline code" className={btnCls} onClick={insertCodeSnippet}>
        <Code className="w-3.5 h-3.5" strokeWidth={1.75} />
      </button>

      <div className={divCls} />

      <div className="flex items-center gap-1 px-1 shrink-0" title="Highlight selected text">
        <Highlighter className={`w-3.5 h-3.5 mr-0.5 ${isLight ? 'text-slate-400' : 'text-zinc-500'}`} strokeWidth={1.75} />
        {TEXT_HIGHLIGHT_COLORS.map((hl) => (
          <button
            key={hl.name}
            title={`Highlight: ${hl.name}`}
            onClick={() => applyHighlight(hl.color)}
            className="w-3.5 h-3.5 rounded-full hover:scale-115 transition-transform"
            style={{ backgroundColor: hl.text }}
          />
        ))}
        <button
          title="Clear highlight"
          onClick={() => applyHighlight('transparent')}
          className={btnCls}
        >
          <Eraser className="w-3 h-3" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
};
