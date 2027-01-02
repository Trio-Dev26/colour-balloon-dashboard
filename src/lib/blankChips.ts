import { Extension } from '@tiptap/core';
import { isHistoryTransaction, undoDepth } from '@tiptap/pm/history';
import { Plugin, PluginKey, type Transaction } from '@tiptap/pm/state';
import { Decoration, DecorationSet, type EditorView } from '@tiptap/pm/view';
import type { Node as ProseMirrorNode } from '@tiptap/pm/model';
import { BLANK_MARKER } from '@/constants/question';

/** Class the editor CSS turns into a numbered chip (globals.css, `.blank-chip`). */
const BLANK_CHIP_CLASS = 'blank-chip';
const BLANK_TEXT = '___';

interface BlankRange {
   from: number;
   to: number;
}

/** Every ___ run in the document, in reading order. */
function findBlanks(doc: ProseMirrorNode): BlankRange[] {
   const blanks: BlankRange[] = [];
   doc.descendants((node, pos) => {
      if (!node.isText || !node.text) return;
      for (const match of node.text.matchAll(BLANK_MARKER)) {
         const from = pos + (match.index ?? 0);
         blanks.push({ from, to: from + match[0].length });
      }
   });
   return blanks;
}

/** Marks every ___ run in the document; the text itself stays ___ (D23), only its look changes. */
const blankDecorations = (doc: ProseMirrorNode) =>
   DecorationSet.create(
      doc,
      findBlanks(doc).map(({ from, to }) => Decoration.inline(from, to, { class: BLANK_CHIP_CLASS }))
   );

/**
 * For each blank after an edit, the index it had before (null for a new blank), or null when the blanks didn't
 * change. A blank keeps its index while any of its underscores survive, so typing or deleting around it, or
 * making it longer or shorter, still counts as the same blank.
 */
function blankSources(transaction: Transaction): (number | null)[] | null {
   const before = findBlanks(transaction.before).map(({ from, to }) => ({
      from: transaction.mapping.map(from, 1),
      to: transaction.mapping.map(to, -1),
   }));
   const after = findBlanks(transaction.doc);
   const sources = after.map(({ from, to }) => {
      const index = before.findIndex((old) => old.from < old.to && old.from < to && from < old.to);
      return index === -1 ? null : index;
   });
   const unchanged = sources.length === before.length && sources.every((source, index) => source === index);
   return unchanged ? null : sources;
}

interface BlankAnswers {
   accepted: string[];
}

interface BlankChipsOptions {
   /** The answers of each blank, in reading order. Leave both out to only show the chips. */
   getAnswers?: () => BlankAnswers[];
   /** Called when blanks are added, removed or reordered, with the answers moved along with their blanks. */
   setAnswers?: (answers: BlankAnswers[]) => void;
}

interface BlankChipsStorage {
   /** Undo steps available after the last transaction. */
   depth: number;
   /** The answers as they were at each undo depth, so undo and redo can bring back a deleted blank's answers. */
   answersAt: Map<number, BlankAnswers[]>;
}

/**
 * Fill-in-the-blank editor: each ___ shows as a numbered chip (1, 2, …) in reading order, matching the
 * answer rows below. Numbering is a CSS counter, so it follows edits without extra state.
 */
export const BlankChips = Extension.create<BlankChipsOptions, BlankChipsStorage>({
   name: 'blankChips',
   addOptions() {
      return {};
   },
   addStorage() {
      return { depth: 0, answersAt: new Map() };
   },
   addProseMirrorPlugins() {
      return [
         new Plugin({
            key: new PluginKey('blankChips'),
            props: { decorations: (state) => blankDecorations(state.doc) },
         }),
      ];
   },
   onTransaction({ editor, transaction }) {
      const { getAnswers, setAnswers } = this.options;
      if (!getAnswers || !setAnswers || !transaction.docChanged) return;

      const { answersAt, depth: previousDepth } = this.storage;
      const depth = undoDepth(editor.state);
      const isHistory = isHistoryTransaction(transaction);
      const isExternal = Boolean(transaction.getMeta('preventUpdate'));
      this.storage.depth = depth;

      // Saved answers no longer line up once content is set from outside, or once the editor drops its oldest undo steps.
      if (isExternal || (!isHistory && depth < previousDepth)) answersAt.clear();
      // Content set from outside (form reset, loading a question) isn't an edit: its blanks already match the rows.
      if (isExternal) return;

      const answers = getAnswers();
      // Copied, because the form changes its rows in place.
      if (depth !== previousDepth) answersAt.set(previousDepth, structuredClone(answers));

      const sources = blankSources(transaction);
      if (!sources) return;
      const restored = isHistory ? answersAt.get(depth) : undefined;
      setAnswers(
         sources.map((source, index) => (source === null ? restored?.[index] : answers[source]) ?? { accepted: [] })
      );
   },
});

/**
 * Inserts a blank at the cursor. Spaces are added only next to other underscores, which would otherwise
 * merge into one longer run and count as a single blank.
 */
export function insertBlank(view: EditorView) {
   const { from, to } = view.state.selection;
   const before = from > 0 ? view.state.doc.textBetween(from - 1, from) : '';
   const after = view.state.doc.textBetween(to, Math.min(to + 1, view.state.doc.content.size));
   const text = `${before === '_' ? ' ' : ''}${BLANK_TEXT}${after === '_' ? ' ' : ''}`;
   view.dispatch(view.state.tr.insertText(text, from, to).scrollIntoView());
   view.focus();
}
