'use client';

import { ContentSkeleton } from '@/components/common/ContentSkeleton';
import { NotFoundState } from '@/components/common/NotFoundState';
import { ROUTES } from '@/constants/routes';
import { usePlan } from '@/hooks/usePlans';
import { planToFormValues } from '@/schemas/plan.schema';
import { PlanForm } from './PlanForm';

// Loads the plan, then opens the shared form pre-filled with its values.
export function PlanEditView({ planId }: { planId: string }) {
   const { data: plan, isPending } = usePlan(planId);

   if (isPending) return <ContentSkeleton />;
   if (!plan) return <NotFoundState entityName="plan" backHref={ROUTES.plans} />;

   return <PlanForm title="Edit plan" planId={planId} defaultValues={planToFormValues(plan)} />;
}
