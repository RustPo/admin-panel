import type { DashboardSummaryTransaction } from '@/shared/api/dashboard/schemas';
import { Avatar } from '@/shared/ui/components/avatar/avatar';

import './transaction.scss';

export const Transaction: React.FC<DashboardSummaryTransaction> = (props) => {
  return (
    <div className="transaction">
      <Avatar value={props.user.name} />

      <div className="transaction__user-info">
        <p className="transaction__username">{props.user.name}</p>
        <span className="transaction__tx-count">
          {props.tx_count} transactions
        </span>
      </div>

      <div className="transaction__amount">
        <span>${props.amount}</span>
      </div>
    </div>
  );
};
