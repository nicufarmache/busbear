import { useQuery } from '@tanstack/react-query'
import { fetchDepartures } from '@/lib/api';

type DeparturesQueryOptions = {
  stopId?: string;
  results?: number;
  enabled?: boolean;
}

export const useDepartures = (options: DeparturesQueryOptions) => useQuery({
  queryKey: ['departures', options.stopId ?? '', options.results ?? 40],
  queryFn: () => fetchDepartures({ stopId: options.stopId ?? '', results: `${options.results ?? 40}` }),
  enabled: options.enabled ?? true,
  staleTime: 30_000,
  refetchInterval: 30_000,
})
