'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { FormProvider, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { FormActions } from '@/components/common/form/FormActions';
import { InfoAlert } from '@/components/common/InfoAlert';
import { PLAN_HINTS } from '@/constants/plan';
import { ROUTES } from '@/constants/routes';
import { useCreatePlan, useUpdatePlan } from '@/hooks/usePlans';
import { apiErrorMessage, toastInvalidLanguages } from '@/lib/form';
import { planFormSchema, toPlanPayload, type PlanFormValues } from '@/schemas/plan.schema';
import { PlanBasicsSection } from './PlanBasicsSection';
import { PlanTermsSections } from './PlanTermsSections';

interface PlanFormProps {
   title: string;
   defaultValues: PlanFormValues;
   /** Edit mode when set. */
   planId?: string;
}

// Full-page Add / Edit plan form (Figma "Add plan", without the Display section: order and status live in the list).
export function PlanForm({ title, defaultValues, planId }: PlanFormProps) {
   const router = useRouter();
   const form = useForm<PlanFormValues>({ resolver: zodResolver(planFormSchema), defaultValues });
   const createPlan = useCreatePlan();
   const updatePlan = useUpdatePlan(planId ?? '');
   const backHref = ROUTES.plansTab(defaultValues.audience);

   const onSubmit = form.handleSubmit(async (values) => {
      try {
         if (planId) await updatePlan.mutateAsync(toPlanPayload(values));
         else await createPlan.mutateAsync(toPlanPayload(values));
         toast.success(planId ? 'Plan updated' : 'Plan created. Set it active from the list when it’s ready.');
         router.push(backHref);
      } catch (error) {
         // Keep the form open with the input, e.g. 409 when the tab already has a plan with this name.
         toast.error(apiErrorMessage(error, 'Couldn’t save the plan. Please try again.'));
      }
   }, toastInvalidLanguages);

   return (
      <FormProvider {...form}>
         <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
            <h2 className="text-2xl leading-7.5 font-bold tracking-[-0.5px]">{title}</h2>
            {!planId && <InfoAlert>{PLAN_HINTS.newPlanInactive}</InfoAlert>}
            <PlanBasicsSection />
            <PlanTermsSections />
            <FormActions
               cancelHref={backHref}
               submitLabel="Save plan"
               isSubmitting={createPlan.isPending || updatePlan.isPending}
            />
         </form>
      </FormProvider>
   );
}
