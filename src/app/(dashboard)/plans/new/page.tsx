import type { Metadata } from 'next';
import { PageBody } from '@/components/layout/PageBody';
import { PageHeader } from '@/components/layout/PageHeader';
import { PlanForm } from '@/components/plans/PlanForm';
import { PLAN_AUDIENCES } from '@/constants/plan';
import { ROUTES } from '@/constants/routes';
import { toPlanAudience } from '@/lib/plan';
import { emptyPlanForm } from '@/schemas/plan.schema';

export const metadata: Metadata = { title: 'Add plan' };

export default async function AddPlanPage({ searchParams }: PageProps<'/plans/new'>) {
   const { audience: requested } = await searchParams;
   const audience = toPlanAudience(typeof requested === 'string' ? requested : undefined);
   const tab = PLAN_AUDIENCES.find((entry) => entry.value === audience);

   return (
      <>
         <PageHeader
            title="Add plan"
            breadcrumbs={[
               { label: 'Plans & pricing', href: ROUTES.plans },
               { label: tab?.tabLabel ?? '', href: ROUTES.plansTab(audience) },
               { label: 'Add plan' },
            ]}
         />
         <PageBody>
            <PlanForm title="Add plan" defaultValues={emptyPlanForm(audience)} />
         </PageBody>
      </>
   );
}
