import { useQuery } from '@tanstack/react-query';
import { getSummary } from '@/shared/api/dashboard/dashboard-api';

export const useGetSummary = () => {
  return useQuery({
    queryKey: ['summary'],
    queryFn: getSummary,
  });
};
