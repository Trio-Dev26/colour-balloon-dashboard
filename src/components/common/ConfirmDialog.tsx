'use client';

import type { ReactElement } from 'react';
import {
   AlertDialog,
   AlertDialogAction,
   AlertDialogCancel,
   AlertDialogContent,
   AlertDialogDescription,
   AlertDialogFooter,
   AlertDialogHeader,
   AlertDialogTitle,
   AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface ConfirmDialogProps {
   /** The element that opens the dialog. Leave it out and pass `open` to open it from elsewhere (e.g. a menu item). */
   trigger?: ReactElement;
   open?: boolean;
   onOpenChange?: (open: boolean) => void;
   title: string;
   description: string;
   confirmLabel: string;
   onConfirm: () => void;
   destructive?: boolean;
}

// FR-CUR-012: every delete asks for confirmation first; so does publishing / unpublishing a module.
export function ConfirmDialog({
   trigger,
   open,
   onOpenChange,
   title,
   description,
   confirmLabel,
   onConfirm,
   destructive,
}: ConfirmDialogProps) {
   return (
      <AlertDialog open={open} onOpenChange={onOpenChange}>
         {trigger && <AlertDialogTrigger render={trigger} />}
         <AlertDialogContent>
            <AlertDialogHeader>
               <AlertDialogTitle>{title}</AlertDialogTitle>
               <AlertDialogDescription>{description}</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
               <AlertDialogCancel>Cancel</AlertDialogCancel>
               <AlertDialogAction variant={destructive ? 'destructive' : 'default'} onClick={onConfirm}>
                  {confirmLabel}
               </AlertDialogAction>
            </AlertDialogFooter>
         </AlertDialogContent>
      </AlertDialog>
   );
}
