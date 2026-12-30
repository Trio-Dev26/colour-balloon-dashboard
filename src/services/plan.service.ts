// Plan API calls (Plans & Payment spec Phase 1). The only layer that talks to the backend.
import axiosApi, { isMissingRecord } from '@/lib/axios';
import { PLAN_PATHS } from '@/constants/api';
import type { Plan, PlanAudience, PlanPayload } from '@/types/api/plan.types';

/** Every plan of both tabs, by audience then position (the API doesn't paginate plans). */
export async function getPlans(): Promise<Plan[]> {
   return (await axiosApi.get<Plan[]>(PLAN_PATHS.list)).data;
}

/** null when the plan doesn't exist (404) or the id isn't a valid UUID (400). */
export async function getPlan(id: string): Promise<Plan | null> {
   try {
      return (await axiosApi.get<Plan>(PLAN_PATHS.detail(id))).data;
   } catch (error) {
      if (isMissingRecord(error)) return null;
      throw error;
   }
}

/** Starts inactive, last in its tab. 409 when the tab already has a plan with that name. */
export async function createPlan(payload: PlanPayload): Promise<Plan> {
   return (await axiosApi.post<Plan>(PLAN_PATHS.list, payload)).data;
}

export async function updatePlan(id: string, payload: PlanPayload): Promise<Plan> {
   return (await axiosApi.patch<Plan>(PLAN_PATHS.detail(id), payload)).data;
}

/** 409 when switching on a second Free plan in the same tab (R1). */
export async function setPlanActive(id: string, active: boolean): Promise<Plan> {
   return (await axiosApi.patch<Plan>(PLAN_PATHS.status(id), { active })).data;
}

/** planIds must list every plan of the tab once, in the new order. */
export async function reorderPlans(audience: PlanAudience, planIds: string[]): Promise<void> {
   await axiosApi.patch(PLAN_PATHS.reorder, { audience, planIds });
}

export async function deletePlan(id: string): Promise<void> {
   await axiosApi.delete(PLAN_PATHS.detail(id));
}
