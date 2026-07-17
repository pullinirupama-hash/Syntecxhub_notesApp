/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NoteColorOption, Note } from './types';

export const COLOR_OPTIONS: NoteColorOption[] = [
  {
    id: 'amber',
    name: 'Warm Amber',
    bgClass: 'bg-amber-50/80 hover:bg-amber-50 dark:bg-amber-950/20 dark:hover:bg-amber-950/30',
    borderClass: 'border-amber-200/60 dark:border-amber-900/40',
    textClass: 'text-amber-900 dark:text-amber-200',
    ringClass: 'focus-visible:ring-amber-400',
    accentClass: 'bg-amber-200 text-amber-900 dark:bg-amber-800 dark:text-amber-100',
  },
  {
    id: 'emerald',
    name: 'Mint Green',
    bgClass: 'bg-emerald-50/80 hover:bg-emerald-50 dark:bg-emerald-950/20 dark:hover:bg-emerald-950/30',
    borderClass: 'border-emerald-200/60 dark:border-emerald-900/40',
    textClass: 'text-emerald-900 dark:text-emerald-200',
    ringClass: 'focus-visible:ring-emerald-400',
    accentClass: 'bg-emerald-200 text-emerald-900 dark:bg-emerald-800 dark:text-emerald-100',
  },
  {
    id: 'sky',
    name: 'Sky Blue',
    bgClass: 'bg-sky-50/80 hover:bg-sky-50 dark:bg-sky-950/20 dark:hover:bg-sky-950/30',
    borderClass: 'border-sky-200/60 dark:border-sky-900/40',
    textClass: 'text-sky-900 dark:text-sky-200',
    ringClass: 'focus-visible:ring-sky-400',
    accentClass: 'bg-sky-200 text-sky-900 dark:bg-sky-800 dark:text-sky-100',
  },
  {
    id: 'purple',
    name: 'Lavender',
    bgClass: 'bg-purple-50/80 hover:bg-purple-50 dark:bg-purple-950/20 dark:hover:bg-purple-950/30',
    borderClass: 'border-purple-200/60 dark:border-purple-900/40',
    textClass: 'text-purple-900 dark:text-purple-200',
    ringClass: 'focus-visible:ring-purple-400',
    accentClass: 'bg-purple-200 text-purple-900 dark:bg-purple-800 dark:text-purple-100',
  },
  {
    id: 'rose',
    name: 'Blossom Pink',
    bgClass: 'bg-rose-50/80 hover:bg-rose-50 dark:bg-rose-950/20 dark:hover:bg-rose-950/30',
    borderClass: 'border-rose-200/60 dark:border-rose-900/40',
    textClass: 'text-rose-900 dark:text-rose-200',
    ringClass: 'focus-visible:ring-rose-400',
    accentClass: 'bg-rose-200 text-rose-900 dark:bg-rose-800 dark:text-rose-100',
  },
  {
    id: 'zinc',
    name: 'Default Grey',
    bgClass: 'bg-zinc-50/80 hover:bg-zinc-50 dark:bg-zinc-900/40 dark:hover:bg-zinc-900/60',
    borderClass: 'border-zinc-200/60 dark:border-zinc-800/60',
    textClass: 'text-zinc-800 dark:text-zinc-200',
    ringClass: 'focus-visible:ring-zinc-400',
    accentClass: 'bg-zinc-200 text-zinc-800 dark:bg-zinc-700 dark:text-zinc-200',
  },
];

export const INITIAL_NOTES: Note[] = [
  {
    id: '1',
    title: '💡 Notes App Features & Instructions',
    content: `Welcome to your Notes App! Here are a few things you can do here:

1. 📌 Pin Important Notes: Pinned notes stay at the very top.
2. 🎨 Customize Colors: Color-code your notes to visually separate projects, work, and personal items.
3. 🏷️ Add Tags: Use tags to categorize your notes. Click any tag on a note or in the sidebar to filter.
4. 🔍 Instant Search: Search through note titles, contents, or tags instantly!
5. 💾 Offline Auto-Save: All your notes are saved to localStorage, meaning they'll persist even if you close the browser.`,
    color: 'amber',
    tags: ['Guide', 'Features'],
    isPinned: true,
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(), // 1 day ago
    updatedAt: new Date(Date.now() - 3600000 * 2).toISOString(),  // 2 hours ago
  },
  {
    id: '2',
    title: '🛒 Weekly Grocery List',
    content: `- Fresh organic spinach 🥬
- Almond milk (Unsweetened)
- Avocados (get 3-4 slightly firm ones)
- Coffee beans (light roast)
- Whole wheat sourdough bread 🍞
- Greek yogurt`,
    color: 'emerald',
    tags: ['Personal', 'Shopping'],
    isPinned: false,
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(), // 12 hours ago
    updatedAt: new Date(Date.now() - 3600000 * 12).toISOString(),
  },
  {
    id: '3',
    title: '✍️ Creative Writing Snippets',
    content: '"The city breathed in neon sighs, a labyrinth of glass and rain. Somewhere in the middle of it all, a single warm light stayed on, refusing to blend into the darkness."',
    color: 'purple',
    tags: ['Creative', 'Ideas'],
    isPinned: false,
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),  // 4 hours ago
    updatedAt: new Date(Date.now() - 3600000 * 4).toISOString(),
  },
];

export function formatDate(isoString: string): string {
  try {
    const date = new Date(isoString);
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch (e) {
    return 'Just now';
  }
}
