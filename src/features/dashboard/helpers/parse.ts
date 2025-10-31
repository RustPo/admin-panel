import type { DashboardSummary } from '@/shared/api/dashboard/schemas';

export type TSummaryUi = TSummaryCard[];

export type TSummaryCard = {
  value: number;
  title: string;
};

export function parseToSummaryUi(
  summaryResponse: DashboardSummary,
): TSummaryUi {
  return [
    {
      title: 'Total Number of Users',
      value: summaryResponse.users_total,
    },
    {
      title: 'Total Cards Issued',
      value: summaryResponse.cards_issued,
    },
    {
      title: 'Average Profit per Client',
      value: summaryResponse.avg_profit_per_client,
    },
    {
      title: 'Total Number of Transactions',
      value: summaryResponse.tx_total,
    },
    {
      title: 'Total Transaction Amount',
      value: summaryResponse.tx_amount_total,
    },
    {
      title: 'Revenue',
      value: summaryResponse.revenue_total,
    },
  ];
}
