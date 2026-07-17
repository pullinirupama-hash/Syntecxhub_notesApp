/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Note } from '../types';
import { COLOR_OPTIONS, formatDate } from '../utils';
import { Pin, Edit3, Trash2, Calendar, Maximize2 } from 'lucide-react';

interface NoteCardProps {
  note: Note;
  searchQuery?: string;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
  onTogglePin: (id: string) => void;
  onExpand: (note: Note) => void;
  onSelectTag: (tag: string) => void;
}

export default function NoteCard({
  note,
  searchQuery = '',
  onEdit,
  onDelete,
  onTogglePin,
  onExpand,
  onSelectTag,
}: NoteCardProps) {
  const colorConfig = COLOR_OPTIONS.find((c) => c.id === note.color) || COLOR_OPTIONS[5];

  // Helper function to highlight matching search keywords
  const highlightText = (text: string, query: string) => {
    if (!query || !query.trim()) return text;
    try {
      const escapedQuery = query.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
      const parts = text.split(new RegExp(`(${escapedQuery})`, 'gi'));
      return parts.map((part, i) =>
        part.toLowerCase() === query.toLowerCase() ? (
          <mark key={i} className="bg-yellow-300/60 text-zinc-950 px-0.5 rounded font-medium shadow-2xs">
            {part}
          </mark>
        ) : (
          part
        )
      );
    } catch (e) {
      return text;
    }
  };

  // Format content to handle line breaks and keyword highlighting correctly
  const renderContent = (text: string) => {
    return text.split('\n').map((line, i) => (
      <span key={i} className="block min-h-[0.5rem]">
        {highlightText(line, searchQuery)}
      </span>
    ));
  };

  const handleCardClick = () => {
    onExpand(note);
  };

  const isRecentlyUpdated = note.updatedAt !== note.createdAt;

  return (
    <div
      id={`note-card-${note.id}`}
      onClick={handleCardClick}
      className={`group relative flex flex-col justify-between rounded-2xl border p-5 transition-all duration-300 hover:shadow-md cursor-pointer hover:-translate-y-0.5 ${colorConfig.bgClass} ${colorConfig.borderClass} ${colorConfig.textClass}`}
    >
      {/* Pin/Hover indicators */}
      <div className="absolute top-4 right-4 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onExpand(note);
          }}
          className="p-1.5 rounded-lg bg-white/75 dark:bg-zinc-950/75 hover:bg-white dark:hover:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/50 transition-colors text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
          title="Expand note"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="space-y-3">
        {/* Title */}
        <div className="flex items-start justify-between pr-4">
          <h4 className="font-serif font-bold text-lg tracking-tight leading-snug line-clamp-2">
            {note.title ? highlightText(note.title, searchQuery) : <span className="italic opacity-50 text-sm font-sans font-normal">Untitled Note</span>}
          </h4>
          {note.isPinned && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onTogglePin(note.id);
              }}
              className="p-1 rounded text-amber-600 dark:text-amber-400 hover:opacity-80 transition-opacity"
              title="Unpin note"
            >
              <Pin className="w-4 h-4 fill-current" />
            </button>
          )}
        </div>

        {/* Content Preview */}
        <p className="text-sm leading-relaxed opacity-90 line-clamp-6 overflow-hidden break-words font-normal">
          {note.content ? renderContent(note.content) : <span className="italic opacity-40">No content</span>}
        </p>
      </div>

      <div className="mt-5 space-y-3.5">
        {/* Tags */}
        {note.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {note.tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectTag(tag);
                }}
                className={`text-[10px] font-semibold px-2 py-0.5 rounded transition-all hover:brightness-95 ${colorConfig.accentClass}`}
              >
                #{tag}
              </button>
            ))}
          </div>
        )}

        {/* Bottom Panel with Date and Action controls */}
        <div className="flex items-center justify-between pt-2 border-t border-zinc-200/40 dark:border-zinc-800/40 text-[11px] opacity-75">
          <span className="flex items-center gap-1 font-medium font-mono">
            <Calendar className="w-3 h-3 text-zinc-400" />
            {formatDate(isRecentlyUpdated ? note.updatedAt : note.createdAt)}
            {isRecentlyUpdated && <span className="text-[9px] font-semibold uppercase tracking-wider text-zinc-400">(Edited)</span>}
          </span>

          <div className="flex items-center gap-1 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onEdit(note);
              }}
              className="p-1.5 rounded-md hover:bg-black/5 dark:hover:bg-white/5 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors"
              title="Edit note"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(note.id);
              }}
              className="p-1.5 rounded-md hover:bg-red-100 dark:hover:bg-red-900/30 text-zinc-500 hover:text-red-600 dark:text-zinc-400 dark:hover:text-red-400 transition-colors"
              title="Delete note"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
