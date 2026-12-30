import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface NumberedSectionProps {
   /** Step number shown in the badge, e.g. 1 for "Basics". */
   step: number;
   title: string;
   description?: string;
   children: ReactNode;
   className?: string;
}

// Bordered form card headed by a numbered badge, title and one-line note (Figma plan form: "1 Basics").
export function NumberedSection({ step, title, description, children, className }: NumberedSectionProps) {
   return (
      <section className={cn('flex flex-col gap-4 rounded-xl border bg-card p-5', className)}>
         <div className="flex flex-col gap-1">
            <h3 className="flex items-center gap-2 text-sm font-semibold">
               <span className="flex size-5 items-center justify-center rounded-md bg-info text-xs text-accent-foreground">
                  {step}
               </span>
               {title}
            </h3>
            {description && <p className="text-xs text-muted-foreground">{description}</p>}
         </div>
         {children}
      </section>
   );
}
