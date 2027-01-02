'use client';

import { useEffect } from 'react';
import { Controller, useFormContext, useWatch } from 'react-hook-form';
import { TagInput } from '@/components/common/form/TagInput';
import { getFieldError } from '@/lib/form';
import { countBlanks, type QuestionFormValues } from '@/schemas/question.schema';
import { ChoiceLetter } from './ChoiceLetter';

// FR-QB-005 / D23: one row per blank in the question, numbered like the blank chips in the editor;
// each blank accepts several answers, added as chips.
export function FillBlankAnswers() {
   const { control, formState, getValues, setValue } = useFormContext<QuestionFormValues>();
   const prompt = useWatch({ control, name: 'promptMy' });
   const count = countBlanks(prompt);

   // The editor moves rows with their blanks as blanks are added or removed (QuestionContentFields); this only
   // fills in rows for blanks that were already in the text, e.g. after switching the type to fill in the blank.
   useEffect(() => {
      const blanks = getValues('blanks');
      if (blanks.length < count) {
         setValue('blanks', [...blanks, ...Array.from({ length: count - blanks.length }, () => ({ accepted: [] }))]);
      }
   }, [count, getValues, setValue]);

   return (
      <section className="flex flex-col gap-3">
         <div className="flex flex-col gap-1">
            <h3 className="text-sm font-semibold">Accepted answers</h3>
            <p className="text-xs text-muted-foreground">
               One row per blank. Type an answer and press Enter. A blank can accept several answers.
            </p>
         </div>
         {count === 0 ? (
            <p className="rounded-lg border border-dashed p-3 text-sm text-muted-foreground">
               No blanks yet. Click <span className="font-medium text-accent-foreground">Insert blank</span> in the
               question toolbar where the answer goes.
            </p>
         ) : (
            Array.from({ length: count }, (_, index) => {
               const name = `blanks.${index}.accepted` as const;
               const error = getFieldError(formState.errors, name);
               return (
                  <div key={index} className="flex flex-col gap-1.5">
                     <div className="flex items-center gap-3">
                        <ChoiceLetter letter={String(index + 1)} />
                        <Controller
                           control={control}
                           name={name}
                           render={({ field }) => (
                              <TagInput
                                 id={name}
                                 label={`Blank ${index + 1} accepted answers`}
                                 tags={field.value ?? []}
                                 onChange={field.onChange}
                                 placeholder="Type and press Enter"
                                 invalid={!!error}
                              />
                           )}
                        />
                     </div>
                     {error && <p className="pl-10 text-sm text-destructive">{error.message}</p>}
                  </div>
               );
            })
         )}
      </section>
   );
}
