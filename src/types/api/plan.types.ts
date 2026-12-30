// Shapes of the NestJS plans API (/admin/plans), Plans & Payment spec Phase 1.

/** The two list tabs: learner (parent) and teacher subscriptions. */
export type PlanAudience = 'LEARNER' | 'TEACHER';

/** FREE = free trial, no price; PAID needs a USD price. */
export type PlanType = 'FREE' | 'PAID';

export interface Plan {
   id: string;
   audience: PlanAudience;
   type: PlanType;
   nameEn: string;
   nameMy: string;
   descriptionEn: string | null;
   descriptionMy: string | null;
   /** Days of access per purchase. */
   durationDays: number;
   /** US dollars as typed (13 = $13.00); null for Free plans. */
   priceUsd: number | null;
   /** Position in its tab, starting at 1; set by drag-and-drop. */
   sequence: number;
   /** Inactive plans are hidden from customers. New plans start inactive. */
   active: boolean;
   createdAt: string;
   updatedAt: string;
}

/** Create and edit body. `null` clears a description. */
export interface PlanPayload {
   audience: PlanAudience;
   type: PlanType;
   nameEn: string;
   nameMy: string;
   descriptionEn: string | null;
   descriptionMy: string | null;
   durationDays: number;
   /** Left out for Free plans. */
   priceUsd?: number;
}
