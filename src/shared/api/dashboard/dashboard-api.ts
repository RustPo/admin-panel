import { api } from '@/shared/api/client';
import { API_DASHBOARD_SUMMARY } from '@/shared/api/urls';
import {
  DashboardSummarySchema,
  type DashboardSummary,
} from '@/shared/api/dashboard/schemas';

export const getSummary = async (): Promise<DashboardSummary> => {
  const res = await api.get<DashboardSummary>(API_DASHBOARD_SUMMARY);

  const parsed = DashboardSummarySchema.safeParse(res.data);
  if (!parsed.success) {
    console.error('Invalid API response:', parsed.error);
    throw new Error('Invalid server response format');
  }
  return parsed.data;
};
