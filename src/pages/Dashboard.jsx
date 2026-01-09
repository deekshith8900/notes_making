import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { collection, query, where, onSnapshot, addDoc, deleteDoc, doc, updateDoc, serverTimestamp, orderBy } from 'firebase/firestore';
import Sidebar from '../components/Sidebar';
import RichTextEditor from '../components/RichTextEditor';

export default function Dashboard() {
    const { currentUser, logout } = useAuth();
    const [notes, setNotes] = useState([]);
    const [currentNote, setCurrentNote] = useState(null);
    const [isSaving, setIsSaving] = useState(false);

    // Fetch Notes
    useEffect(() => {
        if (!currentUser?.uid) return;

        const q = query(
            collection(db, 'notes'),
            where('uid', '==', currentUser.uid)
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const notesData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })).sort((a, b) => {
                // Sort by updatedAt desc
                const timeA = a.updatedAt?.seconds || 0;
                const timeB = b.updatedAt?.seconds || 0;
                return timeB - timeA;
            });
            setNotes(notesData);

            // OPTIONAL: Auto-select recent note on load if none selected
            // if (!currentNote && notesData.length > 0) { // Be careful with this causing loops }
        }, (error) => {
            console.error("Error fetching notes:", error);
        });

        return unsubscribe;
    }, [currentUser.uid]);

    // Create Note
    const createNote = async () => {
        const newNote = {
            uid: currentUser.uid,
            title: '',
            body: '',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        };
        try {
            const docRef = await addDoc(collection(db, 'notes'), newNote);
            // We set the current note immediately, with the ID. 
            // Firestore timestamps might be null initially (serverTimestamp), so we mock them for local state
            setCurrentNote({
                id: docRef.id,
                ...newNote,
                createdAt: { seconds: Date.now() / 1000 },
                updatedAt: { seconds: Date.now() / 1000 }
            });
        } catch (error) {
            console.error("Error creating note:", error);
        }
    };

    // Delete Note
    const deleteNote = async (noteId) => {
        try {
            if (currentNote?.id === noteId) {
                setCurrentNote(null);
            }
            await deleteDoc(doc(db, 'notes', noteId));
        } catch (error) {
            console.error("Error deleting note:", error);
        }
    };

    const handleUpdateNote = (updatedNote) => {
        // Immediate local update for responsiveness
        setCurrentNote(updatedNote);
        setIsSaving(true);
    };

    // Debounced Save
    useEffect(() => {
        if (!currentNote || !currentNote.id) return;

        const timeoutId = setTimeout(async () => {
            if (currentNote.uid === currentUser.uid) {
                try {
                    // Only update if dirty? We don't track dirty state easily here, so we just save.
                    const noteRef = doc(db, 'notes', currentNote.id);
                    await updateDoc(noteRef, {
                        title: currentNote.title || '',
                        body: currentNote.body || '',
                        updatedAt: serverTimestamp()
                    });
                    setIsSaving(false);
                } catch (error) {
                    console.error("Error updating note:", error);
                    setIsSaving(false);
                }
            }
        }, 1000);

        return () => clearTimeout(timeoutId);
    }, [currentNote, currentUser.uid]); // This runs on every keystroke, resetting timer.

    return (
        <div className="flex h-screen w-full bg-[#1c1c1e] text-white overflow-hidden relative font-sans">
            {/* iOS Style Mesh Gradient Background */}
            <div className="absolute inset-0 bg-[#000000]">
                <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/30 rounded-full blur-[150px] animate-pulse" style={{ animationDuration: '8s' }} />
                <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-purple-600/30 rounded-full blur-[150px] animate-pulse" style={{ animationDuration: '10s', animationDelay: '1s' }} />
                <div className="absolute top-[40%] left-[40%] w-[40%] h-[40%] bg-pink-500/10 rounded-full blur-[120px]" />
            </div>

            <div className="flex w-full h-full z-10 relative">
                <Sidebar
                    notes={notes}
                    currentNote={currentNote}
                    onSelectNote={setCurrentNote}
                    onAddNote={createNote}
                    onDeleteNote={deleteNote}
                    onLogout={logout}
                    userEmail={currentUser?.email}
                />

                <div className="flex-1 h-full bg-black/20 backdrop-blur-2xl relative flex flex-col">
                    {currentNote ? (
                        <>
                            <RichTextEditor
                                note={currentNote}
                                onUpdate={handleUpdateNote}
                            />
                            <div className="absolute bottom-4 right-6 text-xs font-medium text-white/30 transition-opacity duration-300 pointer-events-none">
                                {isSaving ? 'Saving to cloud...' : 'Synced'}
                            </div>
                        </>
                    ) : (
                        <div className="flex flex-col h-full items-center justify-center text-white/20 select-none">
                            <div className="w-24 h-24 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 rotate-12">
                                <span className="text-4xl">📝</span>
                            </div>
                            <p className="text-lg font-medium">No Note Selected</p>
                            <p className="text-sm opacity-60 mt-2">Choose a note from the sidebar or create a new one.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
