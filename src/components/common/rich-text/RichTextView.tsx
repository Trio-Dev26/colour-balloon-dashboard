'use client';

import type { Extensions } from '@tiptap/core';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import TextAlign from '@tiptap/extension-text-align';
import { TextStyleKit } from '@tiptap/extension-text-style';

// Read-only render of rich-text HTML. Goes through the Tiptap schema instead of
// dangerouslySetInnerHTML, so only known, safe formatting is ever rendered.
// `extensions` adds display-only extras (e.g. fill-in-the-blank chips); read when the html changes.
export function RichTextView({
   html,
   className,
   extensions = [],
}: {
   html: string;
   className?: string;
   extensions?: Extensions;
}) {
   const editor = useEditor(
      {
         immediatelyRender: false,
         editable: false,
         extensions: [
            StarterKit.configure({ link: false }),
            TextAlign.configure({ types: ['paragraph'] }),
            TextStyleKit,
            ...extensions,
         ],
         content: html,
         editorProps: { attributes: { class: `tiptap-content outline-none ${className ?? ''}` } },
      },
      [html]
   );

   return <EditorContent editor={editor} />;
}
