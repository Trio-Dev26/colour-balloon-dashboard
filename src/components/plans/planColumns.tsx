import type { ReactNode } from 'react';
import { BilingualText } from '@/components/common/BilingualText';
import { ToneBadge } from '@/components/common/ToneBadge';
import { PLAN_STATUS, PLAN_TYPE } from '@/constants/plan';
import { countLabel, formatUsd } from '@/lib/format';
import { planStatusKey } from '@/lib/plan';
import type { Plan } from '@/types/api/plan.types';
import { PlanRowActions } from './PlanRowActions';

export interface PlanColumn {
   id: string;
   header: string;
   cell: (plan: Plan) => ReactNode;
   className?: string;
}

/** Shared by the header and every row so the columns line up (rows are drag-and-drop list items, not <tr>). */
export const PLAN_GRID = 'grid grid-cols-[24px_minmax(0,2fr)_80px_96px_96px_96px_88px] items-center gap-3';

// Figma "Plans & pricing" table. The order column's grip comes from SortableItem; this is its number.
// ponytail: no MMK and Label columns: MMK waits for D10, and the Display section was dropped.
export const PLAN_COLUMNS: PlanColumn[] = [
   { id: 'order', header: '', cell: (plan) => plan.sequence, className: 'text-sm tabular-nums' },
   {
      id: 'name',
      header: 'Plan name',
      cell: (plan) => <BilingualText en={plan.nameEn} my={plan.nameMy} />,
   },
   {
      id: 'type',
      header: 'Type',
      cell: (plan) => <ToneBadge tone={PLAN_TYPE[plan.type].tone}>{PLAN_TYPE[plan.type].label}</ToneBadge>,
   },
   { id: 'duration', header: 'Duration', cell: (plan) => countLabel(plan.durationDays, 'day'), className: 'text-sm' },
   {
      id: 'usd',
      header: 'USD',
      cell: (plan) => (plan.priceUsd === null ? PLAN_TYPE.FREE.label : formatUsd(plan.priceUsd)),
      className: 'text-sm tabular-nums',
   },
   {
      id: 'status',
      header: 'Status',
      cell: (plan) => {
         const status = PLAN_STATUS[planStatusKey(plan)];
         return <ToneBadge tone={status.tone}>{status.label}</ToneBadge>;
      },
   },
   { id: 'actions', header: 'Actions', cell: (plan) => <PlanRowActions plan={plan} />, className: 'justify-self-end' },
];
