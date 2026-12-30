'use client';

import { useWatch } from 'react-hook-form';
import { NumberedSection } from '@/components/common/NumberedSection';
import { TextField } from '@/components/common/form/TextField';
import { PLAN_HINTS, PLAN_LIMITS } from '@/constants/plan';
import type { PlanFormValues } from '@/schemas/plan.schema';

const Unit = ({ children }: { children: string }) => <span className="text-xs text-muted-foreground">{children}</span>;

// "2 Duration" and "3 Prices", side by side. Free plans have no price (USD only until D10 settles MMK).
export function PlanTermsSections() {
   const type = useWatch<PlanFormValues, 'type'>({ name: 'type' });

   return (
      <div className="grid items-stretch gap-6 sm:grid-cols-2">
         <NumberedSection step={2} title="Duration" description="How long access lasts after payment.">
            <div className="flex flex-col gap-1.5">
               <TextField<PlanFormValues>
                  name="durationDays"
                  label="Duration"
                  type="number"
                  placeholder="90"
                  min={PLAN_LIMITS.minDurationDays}
                  max={PLAN_LIMITS.maxDurationDays}
                  endAdornment={<Unit>days</Unit>}
               />
               <p className="text-xs text-muted-foreground">{PLAN_HINTS.duration}</p>
            </div>
         </NumberedSection>
         <NumberedSection step={3} title="Prices" description="What customers pay, in US dollars.">
            {type === 'FREE' ? (
               <p className="text-sm text-muted-foreground">{PLAN_HINTS.freeHasNoPrice}</p>
            ) : (
               <div className="flex flex-col gap-1.5">
                  <TextField<PlanFormValues>
                     name="priceUsd"
                     label="Price USD"
                     placeholder="13.00"
                     endAdornment={<Unit>$</Unit>}
                  />
                  <p className="text-xs text-muted-foreground">{PLAN_HINTS.priceChange}</p>
               </div>
            )}
         </NumberedSection>
      </div>
   );
}
