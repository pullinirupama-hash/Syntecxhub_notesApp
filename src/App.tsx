/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { Note, SortOption } from './types';
import { INITIAL_NOTES, COLOR_OPTIONS } from './utils';
import NoteForm from './components/NoteForm';
import NoteCard from './components/NoteCard';
import NoteDetailsModal from './components/NoteDetailsModal';
import UsageTracker from './components/UsageTracker';
import {
  NotebookPen,
  Search,
  Grid,
  ListFilter,
  Tag,
  X,
  Plus,
  Trash2,
  RefreshCw,
  Archive,
  ArrowUpDown,
  SlidersHorizontal,
} from 'lucide-react';

export default function App() {
  // 1. Core state loaded from LocalStorage
  const [notes, setNotes] = useState<Note[]>(() => {
    try {
      const saved = localStorage.getItem('notes_app_data');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to parse notes from localStorage', e);
    }
    return INITIAL_NOTES;
  });

  // Edit / Details viewing state
  const [noteToEdit, setNoteToEdit] = useState<Note | null>(null);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  // Search & Filtering state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('updated');

  // Sync state back to LocalStorage
  useEffect(() => {
    localStorage.setItem('notes_app_data', JSON.stringify(notes));
  }, [notes]);

  // Extract all unique tags dynamically from the list of notes
  const allTags = useMemo(() => {
    const tagsSet = new Set<string>();
    notes.forEach((note) => {
      note.tags.forEach((tag) => {
        tagsSet.add(tag);
      });
    });
    return Array.from(tagsSet).sort();
  }, [notes]);

  // Handle Note Save (Create or Update)
  const handleSaveNote = (noteData: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString();

    if (noteToEdit) {
      // Editing an existing note
      const updatedNotes = notes.map((n) =>
        n.id === noteToEdit.id
          ? {
              ...n,
              ...noteData,
              updatedAt: now,
            }
          : n
      );
      setNotes(updatedNotes);
      setNoteToEdit(null);
    } else {
      // Creating a new note
      const newNote: Note = {
        ...noteData,
        id: Date.now().toString(),
        createdAt: now,
        updatedAt: now,
      };
      setNotes([newNote, ...notes]);
    }
  };

  // Delete Note
  const handleDeleteNote = (id: string) => {
    setNotes(notes.filter((n) => n.id !== id));
    if (noteToEdit?.id === id) {
      setNoteToEdit(null);
    }
    if (selectedNote?.id === id) {
      setSelectedNote(null);
    }
  };

  // Toggle Pinned Status
  const handleTogglePin = (id: string) => {
    setNotes(
      notes.map((n) => (n.id === id ? { ...n, isPinned: !n.isPinned, updatedAt: new Date().toISOString() } : n))
    );
  };

  // Reset to default preset notes
  const handleResetPresets = () => {
    if (confirm('Are you sure you want to restore the default guide notes? This will overwrite your current notes.')) {
      setNotes(INITIAL_NOTES);
      setNoteToEdit(null);
      setSelectedNote(null);
      clearFilters();
    }
  };

  // Delete all notes
  const handleClearAllNotes = () => {
    if (confirm('Are you sure you want to delete all notes? This cannot be undone.')) {
      setNotes([]);
      setNoteToEdit(null);
      setSelectedNote(null);
      clearFilters();
    }
  };

  // Filter notes based on active Search query, Tag, and Color
  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      // Search Match
      const matchesSearch =
        !searchQuery.trim() ||
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      // Tag Match
      const matchesTag = !selectedTag || note.tags.includes(selectedTag);

      // Color Match
      const matchesColor = !selectedColor || note.color === selectedColor;

      return matchesSearch && matchesTag && matchesColor;
    });
  }, [notes, searchQuery, selectedTag, selectedColor]);

  // Sort notes after filtering
  const sortedNotes = useMemo(() => {
    const list = [...filteredNotes];
    return list.sort((a, b) => {
      if (sortBy === 'created') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      }
      // default: updated date
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });
  }, [filteredNotes, sortBy]);

  // Separate sorted notes into pinned and unpinned categories
  const { pinnedNotes, otherNotes } = useMemo(() => {
    const pinned = sortedNotes.filter((n) => n.isPinned);
    const others = sortedNotes.filter((n) => !n.isPinned);
    return { pinnedNotes: pinned, otherNotes: others };
  }, [sortedNotes]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedTag(null);
    setSelectedColor(null);
  };

  const isFiltersActive = searchQuery.trim() || selectedTag || selectedColor;

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-zinc-900 font-sans flex flex-col antialiased">
      {/* Dynamic Modal for Note Details */}
      {selectedNote && (
        <NoteDetailsModal
          note={selectedNote}
          onClose={() => setSelectedNote(null)}
          onEdit={(note) => {
            setNoteToEdit(note);
            setSelectedNote(null);
          }}
          onDelete={handleDeleteNote}
          onTogglePin={handleTogglePin}
        />
      )}

      {/* Top Header Panel */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-zinc-200/50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-zinc-950 text-white rounded-xl shadow-xs">
              <NotebookPen className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-serif font-extrabold tracking-tight text-zinc-950">Workspace Notes</h1>
              <p className="text-[11px] text-zinc-500 font-medium">Capture ideas beautifully and organize instantly</p>
            </div>
          </div>

          {/* Quick Counter Stats */}
          <div className="flex items-center gap-3">
            <div className="px-3 py-1.5 rounded-full bg-zinc-100 text-zinc-800 border border-zinc-200/50 text-xs font-semibold flex items-center gap-2">
              {notes.length} {notes.length === 1 ? 'Note' : 'Notes'}
            </div>
          </div>
        </div>
      </header>

      {/* Main Container Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT COLUMN: Input form & Sidebar controls (4 cols) */}
        <section className="lg:col-span-4 space-y-6">
          {/* Note Editor Form */}
          <NoteForm noteToEdit={noteToEdit} onSave={handleSaveNote} onCancelEdit={() => setNoteToEdit(null)} />

          {/* Color filter palette */}
          <div className="bg-white border border-zinc-200/60 rounded-2xl p-5 shadow-xs space-y-4">
            <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filter by Color
            </h4>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedColor(null)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                  selectedColor === null
                    ? 'bg-zinc-950 text-white border-zinc-950 shadow-sm'
                    : 'bg-zinc-50 hover:bg-zinc-100 border-zinc-200 text-zinc-700'
                }`}
              >
                All Colors
              </button>
              {COLOR_OPTIONS.map((c) => {
                const isActive = selectedColor === c.id;
                let colorBg = 'bg-zinc-100';
                let dotBg = 'bg-zinc-400';
                
                if (c.id === 'amber') {
                  colorBg = 'bg-amber-50/60 hover:bg-amber-100/80';
                  dotBg = 'bg-amber-400';
                }
                if (c.id === 'emerald') {
                  colorBg = 'bg-emerald-50/60 hover:bg-emerald-100/80';
                  dotBg = 'bg-emerald-400';
                }
                if (c.id === 'sky') {
                  colorBg = 'bg-sky-50/60 hover:bg-sky-100/80';
                  dotBg = 'bg-sky-400';
                }
                if (c.id === 'purple') {
                  colorBg = 'bg-purple-50/60 hover:bg-purple-100/80';
                  dotBg = 'bg-purple-400';
                }
                if (c.id === 'rose') {
                  colorBg = 'bg-rose-50/60 hover:bg-rose-100/80';
                  dotBg = 'bg-rose-400';
                }
                if (c.id === 'zinc') {
                  colorBg = 'bg-zinc-100 hover:bg-zinc-200/80';
                  dotBg = 'bg-zinc-400';
                }

                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedColor(c.id)}
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${colorBg} ${
                      isActive ? 'ring-2 ring-zinc-950 border-zinc-950 font-bold shadow-xs' : 'border-zinc-200/70'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full border border-black/10 ${dotBg}`}></span>
                    {c.name.split(' ')[0]}
                  </button>
                );
              })}
            </div>
          </div>


          {/* Metrics */}
          <UsageTracker
            notes={notes}
          />
        </section>

        {/* RIGHT COLUMN: Search filter & Notes grid list (8 cols) */}
        <section className="lg:col-span-8 flex flex-col space-y-6">
          {/* Search, Filter & Sort Actions Panel */}
          <div className="bg-white border border-zinc-200/80 rounded-2xl p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search Input Bar */}
            <div className="relative flex-1">
              <Search className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400 w-4 h-4 my-auto" />
              <input
                type="text"
                id="note-search-bar"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search note titles, content, or tags..."
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-400 focus:bg-white transition-all text-sm font-medium"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-400 hover:text-zinc-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort Dropdown option */}
            <div className="flex items-center gap-2">
              <label htmlFor="sort-dropdown" className="text-xs font-bold text-zinc-400 uppercase tracking-wider whitespace-nowrap flex items-center gap-1">
                <ArrowUpDown className="w-3.5 h-3.5" />
                Sort By
              </label>
              <select
                id="sort-dropdown"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="px-3 py-2.5 rounded-xl border border-zinc-200 bg-white text-zinc-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-zinc-400"
              >
                <option value="updated">Recently Updated</option>
                <option value="created">Recently Created</option>
                <option value="title">Alphabetical (A-Z)</option>
              </select>
            </div>
          </div>

          {/* Active Filter Indication Row */}
          {isFiltersActive && (
            <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-100 border border-zinc-200/60 rounded-xl px-4 py-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-zinc-500">Active Filters:</span>
                {searchQuery.trim() && (
                  <span className="bg-white px-2 py-1 rounded border border-zinc-200 font-medium text-zinc-700 flex items-center gap-1">
                    Search: "{searchQuery}"
                    <button onClick={() => setSearchQuery('')} className="hover:text-red-500">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {selectedTag && (
                  <span className="bg-white px-2 py-1 rounded border border-zinc-200 font-medium text-zinc-700 flex items-center gap-1">
                    Tag: #{selectedTag}
                    <button onClick={() => setSelectedTag(null)} className="hover:text-red-500">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {selectedColor && (
                  <span className="bg-white px-2 py-1 rounded border border-zinc-200 font-medium text-zinc-700 flex items-center gap-1">
                    Color: {COLOR_OPTIONS.find((c) => c.id === selectedColor)?.name}
                    <button onClick={() => setSelectedColor(null)} className="hover:text-red-500">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={clearFilters}
                className="text-zinc-600 hover:text-red-500 hover:underline font-semibold transition-colors cursor-pointer"
              >
                Clear all filters
              </button>
            </div>
          )}

          {/* Grid list of notes (Pinned vs. Others) */}
          <div className="space-y-8">
            {/* If there are absolutely no notes in storage */}
            {notes.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 px-4 text-center bg-white border border-dashed border-zinc-200 rounded-3xl space-y-4">
                <div className="p-4 rounded-full bg-zinc-50 text-zinc-400">
                  <NotebookPen className="w-12 h-12" />
                </div>
                <div className="space-y-1 max-w-md">
                  <h3 className="text-lg font-bold text-zinc-800">Your Notebook is Empty</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">
                    Write down notes, recipes, ideas, or study goals on the left panel. Your entries automatically save here in your browser.
                  </p>
                </div>
              </div>
            )}

            {/* If notes exist but everything was filtered out */}
            {notes.length > 0 && sortedNotes.length === 0 && (
              <div className="flex flex-col items-center justify-center py-16 px-4 text-center bg-white border border-zinc-200 rounded-3xl space-y-4">
                <div className="p-3 bg-zinc-100 rounded-full text-zinc-400">
                  <Archive className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-zinc-700">No Matching Notes Found</h3>
                  <p className="text-xs text-zinc-500">
                    Try adjusting your keyword spelling or clearing the current tag/color filters.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="px-3 py-1.5 rounded-lg border border-zinc-200 text-zinc-700 font-semibold text-xs hover:bg-zinc-50 transition-all"
                >
                  Reset Active Filters
                </button>
              </div>
            )}

            {/* Pinned section if they exist */}
            {pinnedNotes.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest pl-1 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                  Pinned Notes ({pinnedNotes.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {pinnedNotes.map((note) => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      onEdit={setNoteToEdit}
                      onDelete={handleDeleteNote}
                      onTogglePin={handleTogglePin}
                      onExpand={setSelectedNote}
                      onSelectTag={setSelectedTag}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Other normal notes section */}
            {otherNotes.length > 0 && (
              <div className="space-y-3">
                {pinnedNotes.length > 0 && (
                  <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest pl-1">
                    Other Notes ({otherNotes.length})
                  </h3>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {otherNotes.map((note) => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      onEdit={setNoteToEdit}
                      onDelete={handleDeleteNote}
                      onTogglePin={handleTogglePin}
                      onExpand={setSelectedNote}
                      onSelectTag={setSelectedTag}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Humble Elegant Footer */}
      <footer className="mt-auto py-6 text-center text-xs text-zinc-400 border-t border-zinc-200/60 bg-white">
        <p className="font-medium">Notes App — Crafted for lightweight, instant, offline note-taking</p>
      </footer>
    </div>
  );
}
