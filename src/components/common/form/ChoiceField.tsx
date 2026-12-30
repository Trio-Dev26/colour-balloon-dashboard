'use client';

import type { ReactNode } from 'react';
import { Controller, useFormContext, type FieldValues, type Path } from 'react-hook-form';
import { getFieldError } from '@/lib/form';
import { cn } from '@/lib/utils';
import type { SelectOption } from '@/types/ui/common.types';
import { FormField } from './FormField';

interface ChoiceFieldProps<T extends FieldValues> {
   name: Path<T>;
   label: ReactNode;
   options: readonly SelectOption[];
   /** Read-only: shows the saved choice but can't be changed. */
   disabled?: boolean;
   /** Small note under the options. */
   hint?: string;
   className?: string;
}

// A few side-by-side radio options in one bordered row (Figma "For" / "Plan type" on the plan form).
export function ChoiceField<T extends FieldValues>({
   name,
   label,
   options,
   disabled,
   hint,
   className,
}: ChoiceFieldProps<T>) {
   const { control, formState } = useFormContext<T>();
   const error = getFieldError(formState.errors, name);

   return (
      <FormField id={name} label={label} error={error} className={className}>
         <Controller
            control={control}
            name={name}
            render={({ field }) => (
               <div
                  id={name}
                  role="radiogroup"
                  aria-invalid={!!error}
                  className={cn(
                     'flex overflow-hidden rounded-lg border',
                     error && 'border-destructive',
                     disabled && 'opacity-60'
                  )}
               >
                  {options.map((option) => {
                     const checked = field.value === option.value;
                     return (
                        <label
                           key={option.value}
                           className={cn(
                              'flex h-9 flex-1 items-center justify-center gap-2 border-r text-sm last:border-r-0',
                              checked ? 'bg-info font-medium text-accent-foreground' : 'text-muted-foreground',
                              disabled || option.disabled ? 'cursor-not-allowed' : 'cursor-pointer hover:bg-muted'
                           )}
                        >
                           <input
                              type="radio"
                              name={name}
                              value={option.value}
                              checked={checked}
                              disabled={disabled || option.disabled}
                              onChange={() => field.onChange(option.value)}
                              onBlur={field.onBlur}
                              className="size-3.5 accent-primary"
                           />
                           {option.label}
                        </label>
                     );
                  })}
               </div>
            )}
         />
         {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      </FormField>
   );
}
