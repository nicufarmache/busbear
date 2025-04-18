import { useQuery } from '@tanstack/react-query'
import { fetchLocations } from '@/lib/api';

type LocationsQueryOptions = Parameters<typeof fetchLocations>[0] & {
  enabled?: boolean
}

export const useLocations = (options: LocationsQueryOptions) => useQuery({
  queryKey: ['locations', options.query ?? ''],
  queryFn: () => fetchLocations(options),
  placeholderData: (previousData, previousQuery) => {
    return (previousQuery?.queryKey?.[1] !== '') ? previousData : undefined;
  },
  enabled: options.enabled ?? true,
  staleTime: 86_400_000,
})

