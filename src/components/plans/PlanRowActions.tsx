'use client';

import { useState } from 'react';
import Link from 'next/link';
import { EllipsisIcon, PencilIcon } from 'lucide-react';
import { toast } from 'sonner';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { Button } from '@/components/ui/button';
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuSeparator,
   DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { PLAN_HINTS } from '@/constants/plan';
import { ROUTES } from '@/constants/routes';
import { useDeletePlan, useSetPlanActive } from '@/hooks/usePlans';
import { apiErrorMessage } from '@/lib/form';
import type { Plan } from '@/types/api/plan.types';

function MenuEntry({ title, hint }: { title: string; hint: string }) {
   return (
      <span className="flex flex-col gap-0.5">
         <span>{title}</span>
         <span className="text-xs text-muted-foreground">{hint}</span>
      </span>
   );
}

// Edit pencil + "⋯" menu: Set inactive / Set active, and Delete (Figma plans list).
export function PlanRowActions({ plan }: { plan: Plan }) {
   const [isDeleteOpen, setIsDeleteOpen] = useState(false);
   const setActive = useSetPlanActive();
   const deletePlan = useDeletePlan();

   const toggleActive = () =>
      setActive.mutate(
         { id: plan.id, active: !plan.active },
         {
            onSuccess: () => toast.success(`${plan.nameEn} is now ${plan.active ? 'inactive' : 'active'}`),
            // e.g. 409: the tab already has an active Free plan (R1).
            onError: (error) => toast.error(apiErrorMessage(error, `Couldn’t update ${plan.nameEn}.`)),
         }
      );

   const confirmDelete = () =>
      deletePlan.mutate(plan.id, {
         onSuccess: () => toast.success(`${plan.nameEn} deleted`),
         onError: (error) => toast.error(apiErrorMessage(error, `Couldn’t delete ${plan.nameEn}.`)),
      });

   return (
      <div className="flex items-center justify-end gap-1">
         <Button
            variant="ghost"
            size="icon"
            aria-label={`Edit ${plan.nameEn}`}
            nativeButton={false}
            render={<Link href={ROUTES.editPlan(plan.id)} />}
         >
            <PencilIcon />
         </Button>
         <DropdownMenu>
            <DropdownMenuTrigger
               render={<Button variant="ghost" size="icon" aria-label={`More actions for ${plan.nameEn}`} />}
            >
               <EllipsisIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
               <DropdownMenuItem className="cursor-pointer py-2" disabled={setActive.isPending} onClick={toggleActive}>
                  <MenuEntry
                     title={plan.active ? 'Set inactive' : 'Set active'}
                     hint={plan.active ? PLAN_HINTS.setInactive : PLAN_HINTS.setActive}
                  />
               </DropdownMenuItem>
               <DropdownMenuSeparator />
               {/* ponytail: always enabled until orders exist; then the API returns 409 for used plans (R6). */}
               <DropdownMenuItem
                  variant="destructive"
                  className="cursor-pointer py-2"
                  onClick={() => setIsDeleteOpen(true)}
               >
                  <MenuEntry title="Delete" hint={PLAN_HINTS.delete} />
               </DropdownMenuItem>
            </DropdownMenuContent>
         </DropdownMenu>
         <ConfirmDialog
            open={isDeleteOpen}
            onOpenChange={setIsDeleteOpen}
            title={`Delete ${plan.nameEn}?`}
            description={PLAN_HINTS.deleteConfirm}
            confirmLabel="Delete"
            onConfirm={confirmDelete}
            destructive
         />
      </div>
   );
}
