import { z } from 'zod';
import { PLAN_AUDIENCES, PLAN_LIMITS, PLAN_TYPE } from '@/constants/plan';
import { requiredText } from '@/lib/form';
import type { Plan, PlanAudience, PlanPayload, PlanType } from '@/types/api/plan.types';

const PLAN_TYPES = Object.keys(PLAN_TYPE) as [PlanType, ...PlanType[]];
const AUDIENCES = PLAN_AUDIENCES.map((audience) => audience.value) as [PlanAudience, ...PlanAudience[]];

/** Dollars with at most two decimals, e.g. "13" or "13.50". */
const DOLLARS = /^\d+(\.\d{1,2})?$/;

const optionalText = (label: string) =>
   z.string().trim().max(PLAN_LIMITS.description, `${label} can be at most ${PLAN_LIMITS.description} characters`);

// Plans & Payment spec: who it's for, Free or Paid, names and descriptions in both languages, days, USD price.
export const planFormSchema = z
   .object({
      audience: z.enum(AUDIENCES, 'Choose who the plan is for'),
      type: z.enum(PLAN_TYPES, 'Choose a plan type'),
      nameEn: requiredText('English plan name', PLAN_LIMITS.name),
      nameMy: requiredText('Myanmar plan name', PLAN_LIMITS.name),
      descriptionEn: optionalText('English description'),
      descriptionMy: optionalText('Myanmar description'),
      durationDays: z.string().refine((value) => {
         const days = Number(value);
         return Number.isInteger(days) && days >= PLAN_LIMITS.minDurationDays && days <= PLAN_LIMITS.maxDurationDays;
      }, `Duration must be a whole number of days from ${PLAN_LIMITS.minDurationDays} to ${PLAN_LIMITS.maxDurationDays}`),
      priceUsd: z.string().trim(),
   })
   .refine(
      ({ type, priceUsd }) => {
         if (type === 'FREE') return true;
         const dollars = Number(priceUsd);
         return DOLLARS.test(priceUsd) && dollars >= PLAN_LIMITS.minPriceUsd && dollars <= PLAN_LIMITS.maxPriceUsd;
      },
      { path: ['priceUsd'], message: `Enter a USD price from ${PLAN_LIMITS.minPriceUsd} to ${PLAN_LIMITS.maxPriceUsd}` }
   );

export type PlanFormValues = z.infer<typeof planFormSchema>;

export const emptyPlanForm = (audience: PlanAudience): PlanFormValues => ({
   audience,
   type: 'PAID',
   nameEn: '',
   nameMy: '',
   descriptionEn: '',
   descriptionMy: '',
   durationDays: '',
   priceUsd: '',
});

/** Edit form starting values from the saved plan. */
export function planToFormValues(plan: Plan): PlanFormValues {
   return {
      audience: plan.audience,
      type: plan.type,
      nameEn: plan.nameEn,
      nameMy: plan.nameMy,
      descriptionEn: plan.descriptionEn ?? '',
      descriptionMy: plan.descriptionMy ?? '',
      durationDays: String(plan.durationDays),
      priceUsd: plan.priceUsd === null ? '' : String(plan.priceUsd),
   };
}

/** The create/edit body: dollars as typed, no price for Free plans, and an empty description clears it. */
export function toPlanPayload(values: PlanFormValues): PlanPayload {
   return {
      audience: values.audience,
      type: values.type,
      nameEn: values.nameEn,
      nameMy: values.nameMy,
      descriptionEn: values.descriptionEn || null,
      descriptionMy: values.descriptionMy || null,
      durationDays: Number(values.durationDays),
      priceUsd: values.type === 'PAID' ? Number(values.priceUsd) : undefined,
   };
}
