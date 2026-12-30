'use client';

import { TagsIcon } from 'lucide-react';
import { toast } from 'sonner';
import { ContentSkeleton } from '@/components/common/ContentSkeleton';
import { CreateButton } from '@/components/common/CreateButton';
import { EmptyState } from '@/components/common/EmptyState';
import { UnderlineTabs } from '@/components/common/UnderlineTabs';
import { Button } from '@/components/ui/button';
import { PLAN_AUDIENCE_KEY, PLAN_AUDIENCES, PLAN_FILTER_KEYS, PLAN_HINTS } from '@/constants/plan';
import { ROUTES } from '@/constants/routes';
import { usePlans, useReorderPlans } from '@/hooks/usePlans';
import { useUrlFilters } from '@/hooks/useUrlFilters';
import { apiErrorMessage } from '@/lib/form';
import { filterPlans, toPlanAudience } from '@/lib/plan';
import type { PlanAudience } from '@/types/api/plan.types';
import { PlanFilters } from './PlanFilters';
import { PlanTable } from './PlanTable';

// Learner / Teacher subscription tabs, each with its filters and drag-to-order table (Figma "Plans & pricing").
export function PlanListView() {
   const { get, set } = useUrlFilters();
   const audience = toPlanAudience(get(PLAN_AUDIENCE_KEY));
   const { data: plans, isPending, isError, refetch } = usePlans();
   const reorder = useReorderPlans(audience);

   if (isPending) return <ContentSkeleton />;
   if (isError) {
      return (
         <div className="flex flex-col items-center gap-3 p-10 text-sm text-muted-foreground">
            Couldn&apos;t load plans.
            <Button variant="outline" onClick={() => refetch()}>
               Try again
            </Button>
         </div>
      );
   }

   const tabPlans = (value: PlanAudience) => plans.filter((plan) => plan.audience === value);
   const isFiltered = PLAN_FILTER_KEYS.some((key) => get(key));
   const addPlanButton = <CreateButton label="Add plan" href={ROUTES.newPlan(audience)} />;

   const saveOrder = (planIds: string[]) =>
      reorder.mutate(planIds, {
         onError: (error) => toast.error(apiErrorMessage(error, 'Couldn’t save the new order.')),
      });

   return (
      <UnderlineTabs
         tabs={PLAN_AUDIENCES.map((tab) => ({
            value: tab.value,
            label: (
               <span className="flex items-center gap-2">
                  {tab.tabLabel}
                  <span className="rounded-full bg-muted px-1.5 text-xs text-muted-foreground tabular-nums">
                     {tabPlans(tab.value).length}
                  </span>
               </span>
            ),
         }))}
         value={audience}
         onValueChange={(value) => set(PLAN_AUDIENCE_KEY, value)}
         panelClassName="flex flex-col gap-4 pt-3"
      >
         {(value) => {
            // Only the open tab renders: both share the filter keys in the URL.
            if (value !== audience) return null;
            const all = tabPlans(value);
            if (all.length === 0) {
               return (
                  <EmptyState
                     icon={<TagsIcon className="size-10 text-tertiary-foreground" />}
                     title="No plans yet"
                     description={PLAN_HINTS.newPlanInactive}
                     action={addPlanButton}
                  />
               );
            }
            return (
               <>
                  <PlanFilters action={addPlanButton} />
                  <PlanTable
                     plans={filterPlans(all, { search: get('search'), type: get('type'), status: get('status') })}
                     onReorder={saveOrder}
                     isFiltered={isFiltered}
                     emptyMessage="No plans match these filters."
                  />
                  <p className="text-xs text-muted-foreground">
                     {isFiltered ? PLAN_HINTS.dragDisabled : PLAN_HINTS.listFooter}
                  </p>
               </>
            );
         }}
      </UnderlineTabs>
   );
}
