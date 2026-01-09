import React from 'react';
import { Plus, Trash2, LogOut, FileText, Search } from 'lucide-react';
import { format } from 'date-fns';

export default function Sidebar({ notes, currentNote, onSelectNote, onAddNote, onDeleteNote, onLogout, userEmail }) {
    // Extract snippet from HTML body for preview
    const getSnippet = (html) => {
        if (!html) return 'No additional text';
        const tmp = document.createElement('DIV');
        tmp.innerHTML = html;
        const text = tmp.textContent || tmp.innerText || '';
        return text.substring(0, 60) + (text.length > 60 ? '...' : '');
    };

    return (
        <div className="w-80 h-full flex flex-col border-r border-white/10 bg-black/30 backdrop-blur-xl shrink-0">
            {/* Header */}
            <div className="p-5 pt-8 flex flex-col space-y-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-white tracking-tight">Notes</h1>
                    <button
                        onClick={onAddNote}
                        className="p-2 bg-yellow-500/90 hover:bg-yellow-500 text-black rounded-full transition-all shadow-[0_0_15px_rgba(234,179,8,0.3)] hover:scale-105"
                        title="Create Note"
                    >
                        <Plus size={20} />
                    </button>
                </div>

                {/* Search Bar (Visual only for now) */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                    <input
                        type="text"
                        placeholder="Search"
                        className="w-full bg-white/10 border border-white/5 rounded-lg pl-9 pr-3 py-1.5 text-sm text-white placeholder-white/40 focus:outline-none focus:bg-white/15 transition-all"
                    />
                </div>
            </div>

            {/* Note List */}
            <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-2 scroller">
                {notes.length === 0 ? (
                    <div className="mt-10 text-center text-white/30">
                        <p className="text-sm">No notes yet</p>
                    </div>
                ) : (
                    notes.map((note) => (
                        <div
                            key={note.id}
                            onClick={() => onSelectNote(note)}
                            className={`group relative p-4 rounded-xl cursor-pointer transition-all border ${currentNote?.id === note.id
                                    ? 'bg-white/20 border-white/20 shadow-lg'
                                    : 'bg-transparent border-transparent hover:bg-white/5'
                                }`}
                        >
                            <h3 className={`text-sm font-semibold truncate pr-6 ${currentNote?.id === note.id ? 'text-white' : 'text-white/90'}`}>
                                {note.title || 'Untitled Note'}
                            </h3>

                            <div className="flex items-center justify-between mt-1">
                                <p className="text-xs text-white/50 truncate max-w-[180px]">
                                    {note.updatedAt?.seconds
                                        ? format(new Date(note.updatedAt.seconds * 1000), 'h:mm a')
                                        : 'Now'}
                                    <span className="mx-1">·</span>
                                    <span className="text-white/40">{getSnippet(note.body)}</span>
                                </p>
                            </div>

                            {/* iOS-style slide delete action (simplified to hover button) */}
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onDeleteNote(note.id);
                                }}
                                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-white/30 hover:text-red-400 rounded-full transition-all opacity-0 group-hover:opacity-100"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    ))
                )}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-white/10 bg-black/20 backdrop-blur-md">
                <div className="flex items-center justify-between">
                    <div className="text-xs text-white/40 font-medium">
                        {notes.length} Notes
                    </div>
                    <button
                        onClick={onLogout}
                        className="text-xs text-white/40 hover:text-white transition-colors flex items-center gap-1"
                    >
                        <LogOut size={12} /> Sign Out
                    </button>
                </div>
            </div>
        </div>
    );
}
