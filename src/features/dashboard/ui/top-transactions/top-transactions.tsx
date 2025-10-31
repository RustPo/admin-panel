import { ArrowDown } from '@/assets';
import type { DashboardSummaryTransaction } from '@/shared/api/dashboard/schemas';
import { Transaction } from '@/features/dashboard/ui/transaction/transaction';
import { Empty } from '@/shared/ui/components/empty/empty';

import './top-transactions.scss';

const quantityTransactions = 5;

export const TopTransactions: React.FC<{
  items: DashboardSummaryTransaction[];
}> = (props) => {
  return (
    <div className="top-transactions">
      <div className="top-transactions__header">
        <div className="top-transactions__title">
          Top {quantityTransactions}
          <br />
          Transactions
        </div>
        <div className="top-transactions__sub-title">
          Transactions
          <img src={ArrowDown} alt="" />
        </div>
      </div>

      <div className="top-transactions__transactions">
        {props.items.map(
          (tx, index) =>
            index < quantityTransactions && (
              <Transaction {...tx} key={tx.user.id} />
            ),
        )}

        {props.items.length === 0 && <Empty />}
      </div>
    </div>
  );
};
