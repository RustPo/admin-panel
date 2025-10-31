import type { TSummaryCard } from '@/features/dashboard/helpers/parse';
import './summary-card.scss';

export const SummaryCard: React.FC<TSummaryCard> = (props) => {
  return (
    <div className="summary-card">
      <p className="summary-card__title">{props.title}</p>
      <div className="summary-card__info">
        <span className="summary-card__value">{props.value}</span>
      </div>
    </div>
  );
};
