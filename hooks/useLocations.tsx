import { useQuery } from '@tanstack/react-query'
import { fetchLocations } from '@/lib/api';

type LocationsQueryOptions = Parameters<typeof fetchLocations>[0] & {
  enabled?: boolean
}

export const useLocations = ({ enabled = true, ...params }: LocationsQueryOptions) => useQuery({
  queryKey: ['locations', params.query ?? ''],
  queryFn: () => fetchLocations(params),
  placeholderData: (previousData, previousQuery) => {
    return (previousQuery?.queryKey?.[1] !== '') ? previousData : undefined;
  },
  enabled,
  staleTime: 86_400_000,
})

