import { useGetSummary } from '@/shared/hooks/dashboard';
import { Loader } from '@/shared/ui/components/loader/loader';
import { Title } from '@/shared/ui/components/title/title';
import { Summary } from '@/features/dashboard/ui/summary/summary';
import { parseToSummaryUi } from '@/features/dashboard/helpers/parse';
import { TopTransactions } from '@/features/dashboard/ui/top-transactions/top-transactions';

import './dashboard-content.scss';

export const DashboardContent = () => {
  const { data, isLoading } = useGetSummary();

  return (
    <div className="dashboard-content">
      <Title>Dashboard</Title>
      {isLoading || !data ? (
        <Loader />
      ) : (
        <div className="dashboard-content__summary">
          <Summary items={parseToSummaryUi(data)} />
          <TopTransactions items={data.top_transactions} />
        </div>
      )}
    </div>
  );
};
