/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Note, NoteColorOption } from '../types';
import { COLOR_OPTIONS } from '../utils';
import { Pin, Tag, Plus, Check, X, RotateCcw } from 'lucide-react';

interface NoteFormProps {
  noteToEdit: Note | null;
  onSave: (noteData: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onCancelEdit: () => void;
}

export default function NoteForm({ noteToEdit, onSave, onCancelEdit }: NoteFormProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [color, setColor] = useState('zinc');
  const [isPinned, setIsPinned] = useState(false);
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);

  // Requirement: "Implement useRef for focusing on the input field."
  const titleInputRef = useRef<HTMLInputElement>(null);

  // Sync state with noteToEdit when it changes, and focus the title input field
  useEffect(() => {
    if (noteToEdit) {
      setTitle(noteToEdit.title);
      setContent(noteToEdit.content);
      setColor(noteToEdit.color);
      setIsPinned(noteToEdit.isPinned);
      setTags(noteToEdit.tags);
    } else {
      resetForm();
    }

    // Focus on the input field using the ref
    setTimeout(() => {
      if (titleInputRef.current) {
        titleInputRef.current.focus();
      }
    }, 50);
  }, [noteToEdit]);

  const resetForm = () => {
    setTitle('');
    setContent('');
    setColor('zinc');
    setIsPinned(false);
    setTags([]);
    setTagInput('');
  };

  const handleAddTag = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanTag = tagInput.trim().toLowerCase();
    if (cleanTag && !tags.includes(cleanTag)) {
      setTags([...tags, cleanTag]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  const handleKeyDownTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() && !content.trim()) {
      alert('Please fill out either the title or description of the note.');
      return;
    }
    onSave({
      title: title.trim(),
      content: content.trim(),
      color,
      tags,
      isPinned,
    });
    resetForm();
  };

  const activeColorConfig = COLOR_OPTIONS.find((c) => c.id === color) || COLOR_OPTIONS[5];

  return (
    <div
      id="note-form-container"
      className={`rounded-2xl border p-6 transition-all duration-300 shadow-sm ${activeColorConfig.bgClass} ${activeColorConfig.borderClass}`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-lg text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
          {noteToEdit ? '✏️ Edit Note' : '✍️ Create New Note'}
        </h3>
        
        <button
          type="button"
          id="pin-toggle-btn"
          onClick={() => setIsPinned(!isPinned)}
          className={`p-2 rounded-lg transition-colors duration-200 ${
            isPinned
              ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
              : 'hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 text-zinc-500 dark:text-zinc-400'
          }`}
          title={isPinned ? 'Unpin note' : 'Pin note'}
        >
          <Pin className={`w-5 h-5 ${isPinned ? 'fill-current' : ''}`} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="note-title-input" className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5">
            Title
          </label>
          <input
            ref={titleInputRef} // Using useRef here
            type="text"
            id="note-title-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Give your note a title..."
            className="w-full px-4 py-2.5 rounded-xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-950/70 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600 transition-all text-sm font-medium"
          />
        </div>

        <div>
          <label htmlFor="note-content-input" className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5">
            Content
          </label>
          <textarea
            id="note-content-input"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your thoughts, lists, or ideas..."
            rows={5}
            className="w-full px-4 py-2.5 rounded-xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-950/70 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600 transition-all text-sm resize-none"
          />
          <div className="flex justify-between items-center mt-1 text-[11px] text-zinc-400 font-mono">
            <span>
              {content.trim() ? `${content.trim().split(/\s+/).filter(Boolean).length} words` : '0 words'}
              {content.trim() && ` · ~${Math.ceil(content.trim().split(/\s+/).filter(Boolean).length / 200)} min read`}
            </span>
            <span>
              {content.length} characters
            </span>
          </div>
        </div>

        {/* Tags management */}
        <div>
          <label htmlFor="tag-input" className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5">
            Tags / Labels
          </label>
          <div className="flex gap-2 mb-2">
            <div className="relative flex-1">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-400">
                <Tag className="w-3.5 h-3.5" />
              </span>
              <input
                type="text"
                id="tag-input"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleKeyDownTag}
                placeholder="Add tag (press Enter)"
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-950/70 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600 transition-all text-xs"
              />
            </div>
            <button
              type="button"
              id="add-tag-btn"
              onClick={() => handleAddTag()}
              className="px-3 rounded-xl border border-zinc-200/80 dark:border-zinc-800/80 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300 transition-all flex items-center justify-center"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {tags.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-zinc-200/60 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200 border border-zinc-300/30"
                >
                  #{t}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(t)}
                    className="text-zinc-400 hover:text-red-500 transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Color Palette Choice */}
        <div>
          <span className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
            Note Color
          </span>
          <div className="flex flex-wrap gap-2.5">
            {COLOR_OPTIONS.map((c) => {
              const isActive = color === c.id;
              let colorIndicatorBg = 'bg-zinc-400 border-zinc-500';
              if (c.id === 'amber') colorIndicatorBg = 'bg-amber-400 border-amber-500';
              if (c.id === 'emerald') colorIndicatorBg = 'bg-emerald-400 border-emerald-500';
              if (c.id === 'sky') colorIndicatorBg = 'bg-sky-400 border-sky-500';
              if (c.id === 'purple') colorIndicatorBg = 'bg-purple-400 border-purple-500';
              if (c.id === 'rose') colorIndicatorBg = 'bg-rose-400 border-rose-500';
              if (c.id === 'zinc') colorIndicatorBg = 'bg-zinc-300 border-zinc-400';

              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setColor(c.id)}
                  className={`w-7 h-7 rounded-full border transition-all duration-200 cursor-pointer flex items-center justify-center ${colorIndicatorBg} ${
                    isActive
                      ? 'ring-2 ring-zinc-950 scale-115 shadow-md border-white'
                      : 'hover:scale-110'
                  }`}
                  title={c.name}
                >
                  {isActive && <Check className="w-3.5 h-3.5 text-zinc-950 font-bold" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          {noteToEdit && (
            <button
              type="button"
              id="cancel-edit-btn"
              onClick={onCancelEdit}
              className="flex-1 py-2 px-4 rounded-xl border border-zinc-200 hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-sm font-medium transition-all"
            >
              Cancel
            </button>
          )}
          {!noteToEdit && (
            <button
              type="button"
              id="clear-form-btn"
              onClick={resetForm}
              className="py-2 px-3 rounded-xl border border-zinc-200/80 hover:bg-zinc-100 dark:border-zinc-800/80 dark:hover:bg-zinc-800 text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200 text-sm font-medium transition-all flex items-center gap-1.5"
              title="Clear form"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
          <button
            type="submit"
            id="save-note-btn"
            className="flex-[2] py-2 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 text-sm font-semibold transition-all flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
          >
            {noteToEdit ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {noteToEdit ? 'Save Changes' : 'Add Note'}
          </button>
        </div>
      </form>
    </div>
  );
}
