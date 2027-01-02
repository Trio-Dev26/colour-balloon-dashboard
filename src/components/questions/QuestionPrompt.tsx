import { RichTextView } from '@/components/common/rich-text/RichTextView';
import { BlankChips } from '@/lib/blankChips';
import { htmlToText } from '@/lib/form';
import type { QuestionPreviewData } from '@/types/ui/question.types';

/** Fill-in-the-blank: each ___ shows as the same numbered box as in the editor, matching the answer rows (D23). */
const BLANK_EXTENSIONS = [BlankChips];

type QuestionPromptProps = Pick<QuestionPreviewData, 'type' | 'prompt' | 'promptMediaIds' | 'mediaUrls'> & {
   className?: string;
};

// The question text (numbered blank boxes for fill in the blank) and its prompt images.
export function QuestionPrompt({ type, prompt, promptMediaIds, mediaUrls, className }: QuestionPromptProps) {
   return (
      <>
         {htmlToText(prompt) ? (
            <RichTextView
               html={prompt}
               className={className ?? 'text-base'}
               extensions={type === 'FILL_BLANK' ? BLANK_EXTENSIONS : undefined}
            />
         ) : (
            <p className="text-base text-muted-foreground italic">Your question will appear here.</p>
         )}
         {promptMediaIds.length > 0 && (
            <div className="flex flex-wrap gap-3">
               {promptMediaIds.map((id) => (
                  // Plain <img>: signed URLs are short-lived and can't go through next/image.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={id} src={mediaUrls[id]} alt="" className="max-h-48 rounded-lg border object-contain" />
               ))}
            </div>
         )}
      </>
   );
}
