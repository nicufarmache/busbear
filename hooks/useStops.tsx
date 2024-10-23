import { useQuery } from '@tanstack/react-query'
import { fetchStops } from '@/lib/api';
import type { Location } from '@/lib/api';

type StopsQueryOptions = {
  location?: Location
  results?: number
  enabled?: boolean
}

export const useStops = (options: StopsQueryOptions) => useQuery({
  queryKey: ['stops', options.location ?? ''],
  queryFn: () => fetchStops({ latitude: options.location?.latitude ?? '', longitude: options.location?.longitude ?? '', results: `${options.results ?? 1}` }),
  enabled: options.enabled ?? true,
  staleTime: 1_000,
})

