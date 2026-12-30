import { Suspense } from 'react';
import type { Metadata } from 'next';
import { PageBody } from '@/components/layout/PageBody';
import { PageHeader } from '@/components/layout/PageHeader';
import { PlanListView } from '@/components/plans/PlanListView';

export const metadata: Metadata = { title: 'Plans & pricing' };

export default function PlansPage() {
   return (
      <>
         <PageHeader title="Plans & pricing" description="Set up learner and teacher subscription plans." />
         <PageBody>
            {/* Suspense: the tab and filters come from the URL (useSearchParams). */}
            <Suspense>
               <PlanListView />
            </Suspense>
         </PageBody>
      </>
   );
}
