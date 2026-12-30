'use client';

import { SortableList } from '@/components/common/sortable/SortableList';
import { cn } from '@/lib/utils';
import type { Plan } from '@/types/api/plan.types';
import { PLAN_COLUMNS, PLAN_GRID } from './planColumns';

interface PlanTableProps {
   plans: Plan[];
   /** Saves the new order of the whole tab. */
   onReorder: (planIds: string[]) => void;
   /** While filtered, only part of the tab shows, so its order can't be saved. */
   isFiltered: boolean;
   emptyMessage: string;
}

// Plans of one tab, reordered by dragging the grip (saves on drop, like the other ordered lists).
export function PlanTable({ plans, onReorder, isFiltered, emptyMessage }: PlanTableProps) {
   return (
      <div className="overflow-hidden rounded-lg border">
         <div
            className="flex h-10 items-center gap-3 border-b bg-muted px-3 text-xs font-semibold text-tertiary-foreground uppercase"
            aria-hidden
         >
            <span className="w-8 shrink-0">Order</span>
            <div className={cn(PLAN_GRID, 'flex-1')}>
               {PLAN_COLUMNS.map((column) => (
                  <span key={column.id} className={column.className}>
                     {column.header}
                  </span>
               ))}
            </div>
         </div>
         {plans.length === 0 ? (
            <p className="flex h-24 items-center justify-center text-sm text-muted-foreground">{emptyMessage}</p>
         ) : (
            <SortableList
               items={plans}
               getId={(plan) => plan.id}
               onReorder={(ordered) => onReorder(ordered.map((plan) => plan.id))}
               disabled={isFiltered}
               itemClassName="h-auto min-h-15 py-2"
               getHandleLabel={(plan) => `Drag ${plan.nameEn}`}
               renderItem={(plan) => (
                  <div className={cn(PLAN_GRID, 'flex-1')}>
                     {PLAN_COLUMNS.map((column) => (
                        <div key={column.id} className={cn('min-w-0', column.className)}>
                           {column.cell(plan)}
                        </div>
                     ))}
                  </div>
               )}
            />
         )}
      </div>
   );
}
