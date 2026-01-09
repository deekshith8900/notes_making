import React, { useEffect, useRef } from 'react';
import { Bold, Italic, List, AlignLeft, ArrowLeft } from 'lucide-react';

export default function RichTextEditor({ note, onUpdate }) {
    const contentRef = useRef(null);

    useEffect(() => {
        // Only set initial HTML if it differs significantly to prevent cursor reset issues on re-render
        // But we must handle the case where we switch notes.
        if (contentRef.current) {
            if (contentRef.current.innerHTML !== note.body) {
                // This check is dangerous if we are typing.
                // We need a way to know if this update is "external" (switching notes) or "internal" (typing).
                // Since we control note switching in parent, maybe we can assume if note.id Changed?
            }
        }
    }, [note.id]);

    // Force update content when note ID changes (i.e., switched note)
    useEffect(() => {
        if (contentRef.current) {
            contentRef.current.innerHTML = note.body || '';
        }
    }, [note.id]);

    const execCommand = (command, value = null) => {
        document.execCommand(command, false, value);
        contentRef.current.focus();
    };

    const handleInput = () => {
        if (contentRef.current) {
            onUpdate({ ...note, body: contentRef.current.innerHTML });
        }
    };

    const handleTitleChange = (e) => {
        onUpdate({ ...note, title: e.target.value });
    }

    // Handle format date (iOS style top center date)
    const formattedDate = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', hour: 'numeric', minute: 'numeric' });

    return (
        <div className="flex-1 flex flex-col h-full bg-transparent overflow-hidden">

            {/* Editor Header / Title */}
            <div className="px-8 pt-6 pb-2 shrink-0">
                <div className="text-center mb-4">
                    <span className="text-xs font-medium text-white/30">{formattedDate}</span>
                </div>
                <input
                    type="text"
                    value={note.title || ''}
                    onChange={handleTitleChange}
                    placeholder="Title"
                    className="text-4xl font-bold bg-transparent text-white placeholder-white/20 outline-none w-full tracking-tight"
                />
            </div>

            {/* Toolbar (Floating or Top) - Let's make it subtle */}
            <div className="px-8 py-2 flex items-center gap-1 border-b border-white/5 shrink-0">
                <ToolbarButton onClick={() => execCommand('bold')} icon={<Bold size={18} />} active={false} />
                <ToolbarButton onClick={() => execCommand('italic')} icon={<Italic size={18} />} active={false} />
                <ToolbarButton onClick={() => execCommand('insertUnorderedList')} icon={<List size={18} />} active={false} />
            </div>

            {/* Editor Area */}
            <div className="flex-1 relative overflow-y-auto custom-scrollbar">
                <div
                    ref={contentRef}
                    contentEditable
                    onInput={handleInput}
                    className="w-full h-full outline-none px-8 py-6 prose prose-invert prose-lg max-w-none text-white/80 leading-relaxed"
                    data-placeholder="Start typing..."
                />
            </div>

            <style>{`
        [contenteditable]:empty:before {
            content: attr(data-placeholder);
            color: rgba(255,255,255,0.2);
            cursor: text;
        }
      `}</style>
        </div>
    );
}

function ToolbarButton({ onClick, icon, active }) {
    return (
        <button
            onClick={onClick}
            className={`p-2 rounded-lg transition-all ${active ? 'bg-white/20 text-white' : 'text-white/40 hover:text-white hover:bg-white/10'}`}
        >
            {icon}
        </button>
    );
}
