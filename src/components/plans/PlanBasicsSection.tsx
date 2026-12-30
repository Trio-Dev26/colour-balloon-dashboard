'use client';

import { NumberedSection } from '@/components/common/NumberedSection';
import { BilingualFields } from '@/components/common/form/BilingualFields';
import { ChoiceField } from '@/components/common/form/ChoiceField';
import { TextField } from '@/components/common/form/TextField';
import { PLAN_AUDIENCES, PLAN_HINTS, PLAN_LIMITS, PLAN_TYPE_OPTIONS } from '@/constants/plan';
import type { PlanFormValues } from '@/schemas/plan.schema';

const AUDIENCE_OPTIONS = PLAN_AUDIENCES.map(({ value, label }) => ({ value, label }));

// "1 Basics": who the plan is for, Free or Paid, then name and description in English and Myanmar.
export function PlanBasicsSection() {
   return (
      <NumberedSection step={1} title="Basics" description="Who the plan is for and what it’s called.">
         <div className="grid items-start gap-4 sm:grid-cols-2">
            <ChoiceField<PlanFormValues> name="audience" label="For" options={AUDIENCE_OPTIONS} />
            <ChoiceField<PlanFormValues>
               name="type"
               label="Plan type"
               options={PLAN_TYPE_OPTIONS}
               hint={PLAN_HINTS.freeOncePerAccount}
            />
         </div>
         <BilingualFields>
            {(suffix, languageName) => (
               <div className="grid items-start gap-4 sm:grid-cols-2">
                  <TextField<PlanFormValues>
                     name={`name${suffix}`}
                     label="Plan name"
                     placeholder={`e.g. 3 months, in ${languageName}`}
                     maxLength={PLAN_LIMITS.name}
                  />
                  <TextField<PlanFormValues>
                     name={`description${suffix}`}
                     label="Description (optional)"
                     placeholder={`What the plan includes, in ${languageName}`}
                     maxLength={PLAN_LIMITS.description}
                  />
               </div>
            )}
         </BilingualFields>
      </NumberedSection>
   );
}
