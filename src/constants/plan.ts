import type { PlanAudience, PlanType } from '@/types/api/plan.types';
import type { SelectOption, Tone } from '@/types/ui/common.types';

/** What the backend accepts (Plans & Payment spec Phase 1). */
export const PLAN_LIMITS = {
   name: 100,
   description: 500,
   minDurationDays: 1,
   maxDurationDays: 3650,
   minPriceUsd: 0.01,
   maxPriceUsd: 1000,
} as const;

/** One tab per audience, in Figma order. */
export const PLAN_AUDIENCES: { value: PlanAudience; label: string; tabLabel: string }[] = [
   { value: 'LEARNER', label: 'Learner', tabLabel: 'Learner subscriptions' },
   { value: 'TEACHER', label: 'Teacher', tabLabel: 'Teacher subscriptions' },
];

export const DEFAULT_PLAN_AUDIENCE: PlanAudience = 'LEARNER';

export const PLAN_TYPE: Record<PlanType, { label: string; tone: Tone }> = {
   FREE: { label: 'Free', tone: 'neutral' },
   PAID: { label: 'Paid', tone: 'primary' },
};

export const PLAN_TYPE_OPTIONS: SelectOption[] = (Object.keys(PLAN_TYPE) as PlanType[]).map((type) => ({
   value: type,
   label: PLAN_TYPE[type].label,
}));

/** Status filter values in the URL (?status=active|inactive). */
export const PLAN_STATUS = {
   active: { label: 'Active', tone: 'success' },
   inactive: { label: 'Inactive', tone: 'neutral' },
} as const satisfies Record<string, { label: string; tone: Tone }>;

export type PlanStatusKey = keyof typeof PLAN_STATUS;

export const PLAN_STATUS_OPTIONS: SelectOption[] = (Object.keys(PLAN_STATUS) as PlanStatusKey[]).map((key) => ({
   value: key,
   label: PLAN_STATUS[key].label,
}));

/** URL query keys the plan list filters by; `audience` (the tab) is kept apart. */
export const PLAN_FILTER_KEYS = ['search', 'type', 'status'] as const;
export const PLAN_AUDIENCE_KEY = 'audience';

export const PLAN_HINTS = {
   listFooter: 'Drag ⠿ to change the order customers see. Only one active Free plan per tab.',
   dragDisabled: 'Clear the filters to change the order.',
   freeOncePerAccount: 'Free plans can be used once per account.',
   duration: 'e.g. 14 for a trial, 30, 90 or 365 for paid plans.',
   freeHasNoPrice: 'Free plans have no price.',
   priceChange: 'A price change applies to new purchases only.',
   newPlanInactive: 'New plans start inactive. Set them active from the list when they’re ready.',
   setInactive: 'Hide from customers. Current users keep access.',
   setActive: 'Show to customers on this tab.',
   delete: 'Only for plans nobody has used.',
   deleteConfirm: 'The plan will be removed for good. To hide it from customers instead, set it inactive.',
} as const;
