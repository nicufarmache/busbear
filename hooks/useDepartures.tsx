import { useQuery } from '@tanstack/react-query'
import { fetchDeparturesWithRetry } from '@/lib/api';

type DeparturesQueryOptions = {
  stopId?: string;
  results?: number;
  duration?: number; 
  enabled?: boolean;
}

export const useDepartures = (options: DeparturesQueryOptions) => useQuery({
  queryKey: ['departures', options.stopId ?? '', options.results ?? 200],
  queryFn: () => fetchDeparturesWithRetry({ stopId: options.stopId ?? '', results: `${options.results ?? 200}`, duration: `${options.duration ?? 180}` }),
  enabled: options.enabled ?? true,
  staleTime: 30_000,
  refetchInterval: 30_000,
})
