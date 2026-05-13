import { fetchStops } from '@/lib/api';
import { useQuery } from '@tanstack/react-query';

export type StopsQueryOptions = {
  latitude?: string
  longitude?: string
  results?: number
  enabled?: boolean
}

export const useStops = (options: StopsQueryOptions) => useQuery({
  queryKey: ['stops', options.latitude ?? '', options.longitude ?? '', options.results ?? 1],
  queryFn: () => fetchStops({ latitude: options.latitude ?? '', longitude: options.longitude ?? '', results: options.results ?? 1 }),
  enabled: options.enabled ?? true,
  staleTime: 1_000,
})

