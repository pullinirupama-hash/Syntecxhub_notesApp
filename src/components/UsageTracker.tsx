/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo } from 'react';
import { Note } from '../types';
import { 
  BarChart3, 
  Sparkles,
  Layers,
  FileText,
  Tag
} from 'lucide-react';

interface UsageTrackerProps {
  notes: Note[];
}

export default function UsageTracker({
  notes,
}: UsageTrackerProps) {
  // Calculate stats dynamically
  const stats = useMemo(() => {
    const totalNotes = notes.length;
    
    let totalCharacters = 0;
    let totalWords = 0;
    const uniqueTags = new Set<string>();

    notes.forEach((note) => {
      totalCharacters += note.title.length + note.content.length;
      
      const wordsInTitle = note.title.trim().split(/\s+/).filter(Boolean).length;
      const wordsInContent = note.content.trim().split(/\s+/).filter(Boolean).length;
      totalWords += wordsInTitle + wordsInContent;

      note.tags.forEach((t) => uniqueTags.add(t));
    });

    // Estimate storage usage (roughly 2 bytes per char in JS string)
    const estimatedBytes = totalCharacters * 2;
    const kbStr = (estimatedBytes / 1024).toFixed(2);

    return {
      totalNotes,
      totalWords,
      uniqueTagsCount: uniqueTags.size,
      estimatedKb: kbStr,
    };
  }, [notes]);

  return (
    <div className="space-y-6">
      {/* SECTION: Application Usage Statistics */}
      <div className="bg-white border border-zinc-200/80 rounded-2xl p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-zinc-100">
          <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
            <BarChart3 className="w-3.5 h-3.5" />
            Workspace Metrics
          </h4>
          <span className="text-[10px] font-mono text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded-md font-semibold">
            Local Storage
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-zinc-50/50 p-3 rounded-xl border border-zinc-100/80 flex flex-col justify-between">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1">
              <FileText className="w-3 h-3 text-zinc-400" /> Notes Count
            </span>
            <span className="text-2xl font-bold text-zinc-800 mt-1">{stats.totalNotes}</span>
          </div>

          <div className="bg-zinc-50/50 p-3 rounded-xl border border-zinc-100/80 flex flex-col justify-between">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-500" /> Word Count
            </span>
            <span className="text-2xl font-bold text-zinc-800 mt-1">{stats.totalWords}</span>
          </div>

          <div className="bg-zinc-50/50 p-3 rounded-xl border border-zinc-100/80 flex flex-col justify-between">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1">
              <Tag className="w-3 h-3 text-zinc-400" /> Unique Tags
            </span>
            <span className="text-2xl font-bold text-zinc-800 mt-1">{stats.uniqueTagsCount}</span>
          </div>

          <div className="bg-zinc-50/50 p-3 rounded-xl border border-zinc-100/80 flex flex-col justify-between">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1">
              <Layers className="w-3 h-3 text-zinc-400" /> Storage Used
            </span>
            <span className="text-sm font-mono font-bold text-zinc-800 mt-2">{stats.estimatedKb} KB</span>
          </div>
        </div>

        {/* Dynamic storage note info */}
        <p className="text-[10px] text-zinc-400 leading-normal italic">
          💡 Data is encrypted and saved directly within your browser's sandboxed local storage partition.
        </p>
      </div>
    </div>
  );
}

