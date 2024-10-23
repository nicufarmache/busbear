//https://v6-vbb.nicu.ro/stops/900017101

import { useQuery } from '@tanstack/react-query'
import { fetchStop } from '@/lib/api';

type StopQueryOptions = {
  id: string,
  enabled?: boolean
}

export const useStop = (options: StopQueryOptions) => useQuery({
  queryKey: ['stop', options.id ?? ''],
  queryFn: () => fetchStop({ id: options.id ?? ''}),
  enabled: options.enabled ?? true,
  staleTime: 100_000_000,
})

