import { fetchFastStart } from '@/lib/api';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { StopsQueryOptions } from './useStops';



export const useFastStart = (options: StopsQueryOptions) => {
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: ['fast-start', options.latitude ?? '', options.longitude ?? '', options.results ?? 1],
    queryFn: async () => {
      const data = await fetchFastStart({ latitude: options.latitude ?? '', longitude: options.longitude ?? ''})
      console.log('useFastStart: data', data)
      if (data?.stops) queryClient.setQueryData(['stops', options.latitude ?? '', options.longitude ?? '', 1], data.stops)
      if (data?.stops?.[0]?.id && data?.departures) queryClient.setQueryData(['departures', data.stops[0].id , 200], { departures: data.departures, realtimeDataUpdatedAt: data.realtimeDataUpdatedAt })
      return data;
    },
    enabled: options.enabled ?? true,
    staleTime: 1_000,
  });
}
