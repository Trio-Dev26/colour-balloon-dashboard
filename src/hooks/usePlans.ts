import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
   createPlan,
   deletePlan,
   getPlan,
   getPlans,
   reorderPlans,
   setPlanActive,
   updatePlan,
} from '@/services/plan.service';
import type { Plan, PlanAudience, PlanPayload } from '@/types/api/plan.types';
import { planKeys } from './queryKeys';

/** Both tabs' plans in one list; split by `audience` on the screen. */
export function usePlans() {
   return useQuery({ queryKey: planKeys.list(), queryFn: getPlans });
}

export function usePlan(id: string) {
   return useQuery({ queryKey: planKeys.detail(id), queryFn: () => getPlan(id) });
}

function useInvalidatePlans() {
   const queryClient = useQueryClient();
   return () => queryClient.invalidateQueries({ queryKey: planKeys.all });
}

export function useCreatePlan() {
   const invalidate = useInvalidatePlans();
   return useMutation({ mutationFn: (payload: PlanPayload) => createPlan(payload), onSuccess: invalidate });
}

export function useUpdatePlan(id: string) {
   const invalidate = useInvalidatePlans();
   return useMutation({ mutationFn: (payload: PlanPayload) => updatePlan(id, payload), onSuccess: invalidate });
}

export function useSetPlanActive() {
   const invalidate = useInvalidatePlans();
   return useMutation({
      mutationFn: ({ id, active }: { id: string; active: boolean }) => setPlanActive(id, active),
      onSuccess: invalidate,
   });
}

export function useDeletePlan() {
   const invalidate = useInvalidatePlans();
   return useMutation({ mutationFn: (id: string) => deletePlan(id), onSuccess: invalidate });
}

/** Puts `planIds` (one tab, new order) first in the cached list so the dropped row stays put while saving. */
const applyOrder = (plans: Plan[], planIds: string[]): Plan[] => {
   const moved = planIds
      .map((id, index) => {
         const plan = plans.find((candidate) => candidate.id === id);
         return plan && { ...plan, sequence: index + 1 };
      })
      .filter((plan): plan is Plan => Boolean(plan));
   const others = plans.filter((plan) => !planIds.includes(plan.id));
   return [...others, ...moved];
};

/** Drag-and-drop in the list saves at once; on failure the old order comes back. */
export function useReorderPlans(audience: PlanAudience) {
   const queryClient = useQueryClient();
   return useMutation({
      mutationFn: (planIds: string[]) => reorderPlans(audience, planIds),
      onMutate: async (planIds) => {
         await queryClient.cancelQueries({ queryKey: planKeys.list() });
         const previous = queryClient.getQueryData<Plan[]>(planKeys.list());
         if (previous) queryClient.setQueryData(planKeys.list(), applyOrder(previous, planIds));
         return { previous };
      },
      onError: (_error, _planIds, context) => {
         if (context?.previous) queryClient.setQueryData(planKeys.list(), context.previous);
      },
      onSettled: () => queryClient.invalidateQueries({ queryKey: planKeys.all }),
   });
}
