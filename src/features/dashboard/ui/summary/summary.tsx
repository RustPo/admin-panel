import { SummaryCard } from '@/features/dashboard/ui/summary-card/summary-card';
import type { TSummaryUi } from '@/features/dashboard/helpers/parse';
import './summary.scss';

export const Summary: React.FC<{ items: TSummaryUi }> = (props) => {
  return (
    <div className="summary">
      {props.items.map((item) => (
        <SummaryCard {...item} key={item.title} />
      ))}
    </div>
  );
};
