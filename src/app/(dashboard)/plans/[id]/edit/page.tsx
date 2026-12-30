import type { Metadata } from 'next';
import { PageBody } from '@/components/layout/PageBody';
import { PageHeader } from '@/components/layout/PageHeader';
import { PlanEditView } from '@/components/plans/PlanEditView';
import { ROUTES } from '@/constants/routes';

export const metadata: Metadata = { title: 'Edit plan' };

export default async function EditPlanPage({ params }: PageProps<'/plans/[id]/edit'>) {
   const { id } = await params;

   return (
      <>
         <PageHeader
            title="Edit plan"
            breadcrumbs={[{ label: 'Plans & pricing', href: ROUTES.plans }, { label: 'Edit plan' }]}
         />
         <PageBody>
            <PlanEditView planId={id} />
         </PageBody>
      </>
   );
}
