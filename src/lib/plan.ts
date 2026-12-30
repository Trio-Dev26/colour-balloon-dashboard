import { PLAN_AUDIENCES, DEFAULT_PLAN_AUDIENCE, PLAN_STATUS, type PlanStatusKey } from '@/constants/plan';
import type { Plan, PlanAudience } from '@/types/api/plan.types';

export interface PlanListFilters {
   search?: string;
   type?: string;
   status?: string;
}

/** The tab from the URL; anything unknown opens the Learner tab. */
export const toPlanAudience = (value: string | null | undefined): PlanAudience =>
   PLAN_AUDIENCES.find((audience) => audience.value === value)?.value ?? DEFAULT_PLAN_AUDIENCE;

export const planStatusKey = (plan: Plan): PlanStatusKey => (plan.active ? 'active' : 'inactive');

/** Client-side filtering: plans are few and the API sends them all. */
export function filterPlans(plans: Plan[], { search, type, status }: PlanListFilters): Plan[] {
   const query = search?.trim().toLowerCase();
   return plans.filter(
      (plan) =>
         (!query || plan.nameEn.toLowerCase().includes(query) || plan.nameMy.includes(query)) &&
         (!type || plan.type === type) &&
         (!status || !(status in PLAN_STATUS) || planStatusKey(plan) === status)
   );
}
