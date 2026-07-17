/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Note {
  id: string;
  title: string;
  content: string;
  color: string; // Tailwind color class name prefix (e.g. 'amber', 'emerald', 'sky')
  tags: string[];
  isPinned: boolean;
  createdAt: string; // ISO string
  updatedAt: string; // ISO string
}

export type SortOption = 'updated' | 'created' | 'title';

export interface NoteColorOption {
  id: string;
  name: string;
  bgClass: string;
  borderClass: string;
  textClass: string;
  ringClass: string;
  accentClass: string;
}
