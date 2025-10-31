import type { FC } from 'react';
import { DashboardContent } from '@/features/dashboard/containers/dashboard-content/dashboard-content';
import { BasicLayout } from '@/shared/ui/layouts/basic-layout/basic-layout';

export const DashboardPage: FC = () => {
  return (
    <BasicLayout>
      <DashboardContent />
    </BasicLayout>
  );
};
