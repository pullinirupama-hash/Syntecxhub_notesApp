/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Note } from '../types';
import { COLOR_OPTIONS, formatDate } from '../utils';
import { Pin, Edit3, Trash2, X, Copy, Check, Calendar, Tag } from 'lucide-react';

interface NoteDetailsModalProps {
  note: Note | null;
  onClose: () => void;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
  onTogglePin: (id: string) => void;
}

export default function NoteDetailsModal({
  note,
  onClose,
  onEdit,
  onDelete,
  onTogglePin,
}: NoteDetailsModalProps) {
  const [copied, setCopied] = useState(false);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!note) return null;

  const colorConfig = COLOR_OPTIONS.find((c) => c.id === note.color) || COLOR_OPTIONS[5];

  const handleCopy = async () => {
    try {
      const textToCopy = `${note.title}\n\n${note.content}`;
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const renderContent = (text: string) => {
    return text.split('\n').map((line, i) => (
      <span key={i} className="block min-h-[0.75rem]">
        {line}
      </span>
    ));
  };

  return (
    <div
      id="note-details-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-fade-in"
      onClick={onClose}
    >
      <div
        className={`w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl border shadow-xl overflow-hidden transition-all duration-300 scale-100 ${colorConfig.bgClass} ${colorConfig.borderClass} ${colorConfig.textClass}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header toolbar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200/40 dark:border-zinc-800/40">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onTogglePin(note.id)}
              className={`p-2 rounded-lg transition-colors ${
                note.isPinned
                  ? 'bg-amber-100/80 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
                  : 'hover:bg-black/5 dark:hover:bg-white/5 text-zinc-500'
              }`}
              title={note.isPinned ? 'Unpin note' : 'Pin note'}
            >
              <Pin className={`w-4 h-4 ${note.isPinned ? 'fill-current' : ''}`} />
            </button>
            
            <button
              type="button"
              onClick={handleCopy}
              className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-zinc-500 transition-colors flex items-center gap-1.5"
              title="Copy note content"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 font-mono">Copied!</span>
                </>
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                onEdit(note);
                onClose();
              }}
              className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors flex items-center gap-1"
              title="Edit note"
            >
              <Edit3 className="w-4 h-4" />
              <span className="text-xs font-medium">Edit</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (confirm('Are you sure you want to delete this note?')) {
                  onDelete(note.id);
                  onClose();
                }
              }}
              className="p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 text-zinc-500 hover:text-red-600 dark:text-zinc-400 dark:hover:text-red-400 transition-colors flex items-center gap-1"
              title="Delete note"
            >
              <Trash2 className="w-4 h-4" />
              <span className="text-xs font-medium">Delete</span>
            </button>
            <div className="w-px h-5 bg-zinc-200/40 dark:bg-zinc-800/40 mx-1"></div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors"
              title="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content body */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          <h2 className="text-2xl font-bold tracking-tight leading-tight">
            {note.title || <span className="italic opacity-50 font-normal">Untitled Note</span>}
          </h2>

          <div className="text-base leading-relaxed opacity-95 whitespace-pre-wrap break-words font-normal">
            {note.content ? renderContent(note.content) : <span className="italic opacity-40">No content</span>}
          </div>
        </div>

        {/* Footer info panel */}
        <div className="px-8 py-4 border-t border-zinc-200/40 dark:border-zinc-800/40 flex flex-wrap items-center justify-between gap-4 text-xs opacity-85">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-medium font-mono text-zinc-500 dark:text-zinc-400">
              <Calendar className="w-4 h-4 text-zinc-400" />
              Created: {formatDate(note.createdAt)}
            </span>
            {note.updatedAt !== note.createdAt && (
              <span className="flex items-center gap-1.5 font-medium font-mono text-zinc-500 dark:text-zinc-400">
                <Calendar className="w-4 h-4 text-zinc-400" />
                Updated: {formatDate(note.updatedAt)}
              </span>
            )}
          </div>

          {note.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 items-center">
              <Tag className="w-3.5 h-3.5 text-zinc-400" />
              {note.tags.map((tag) => (
                <span
                  key={tag}
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded ${colorConfig.accentClass}`}
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
