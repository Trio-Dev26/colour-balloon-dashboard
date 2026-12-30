'use client';

import type { ReactNode } from 'react';
import { ClearFiltersButton } from '@/components/common/ClearFiltersButton';
import { FilterSelect } from '@/components/common/FilterSelect';
import { SearchInput } from '@/components/common/SearchInput';
import { PLAN_FILTER_KEYS, PLAN_STATUS_OPTIONS, PLAN_TYPE_OPTIONS } from '@/constants/plan';
import { useClearableFilters } from '@/hooks/useClearableFilters';
import { useUrlFilters } from '@/hooks/useUrlFilters';

// Search + Type + Status for the plans list. Values live in the URL (?search=&type=&status=).
export function PlanFilters({ action }: { action?: ReactNode }) {
   const filters = useUrlFilters();
   const { searchRef, hasActiveFilters, clearFilters } = useClearableFilters(PLAN_FILTER_KEYS);

   return (
      <div className="flex flex-wrap items-center justify-between gap-3">
         <div className="flex flex-1 flex-wrap items-center gap-3">
            <SearchInput
               ref={searchRef}
               placeholder="Search plan"
               aria-label="Search plans"
               className="w-62"
               defaultValue={filters.get('search')}
               onChange={(event) => filters.set('search', event.target.value)}
            />
            <FilterSelect
               placeholder="Type"
               options={PLAN_TYPE_OPTIONS}
               value={filters.get('type')}
               onValueChange={(value) => filters.set('type', value)}
            />
            <FilterSelect
               placeholder="Status"
               options={PLAN_STATUS_OPTIONS}
               value={filters.get('status')}
               onValueChange={(value) => filters.set('status', value)}
            />
            {hasActiveFilters && <ClearFiltersButton onClear={clearFilters} />}
         </div>
         {action}
      </div>
   );
}
