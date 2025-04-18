//https://v6-vbb.nicu.ro/stops/900017101

import { useQuery } from '@tanstack/react-query'
import { fetchTrip } from '@/lib/api';

type TripQueryOptions = {
  id: string,
  enabled?: boolean
}

export const useTrip = (options: TripQueryOptions) => useQuery({
  queryKey: ['trip', options.id ?? ''],
  queryFn: () => fetchTrip({ id: options.id ?? ''}),
  enabled: options.enabled ?? true,
  staleTime: 20_000,
  refetchInterval: 20_000,
})

