import z from 'zod';

export const DashboardSummaryTransaxtionResponseSchema = z.object({
  user: z.object({
    id: z.string(),
    name: z.string(),
    email: z.string(),
    username: z.string(),
  }),
  amount: z.number(),
  tx_count: z.number(),
});

export const DashboardSummarySchema = z.object({
  users_total: z.number(),
  cards_issued: z.number(),
  avg_profit_per_client: z.number(),
  tx_total: z.number(),
  tx_amount_total: z.number(),
  revenue_total: z.number(),
  top_transactions: z.array(DashboardSummaryTransaxtionResponseSchema),
  last_updated: z.string(),
});

export type DashboardSummary = z.infer<typeof DashboardSummarySchema>;

export type DashboardSummaryTransaction = z.infer<
  typeof DashboardSummaryTransaxtionResponseSchema
>;
