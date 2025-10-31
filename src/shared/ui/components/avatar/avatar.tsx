import { getAva } from '@/shared/utils/get-ava';
import './avatar.scss';

export const Avatar: React.FC<{ value: string }> = (props) => {
  return <div className="avatar">{getAva(props.value)}</div>;
};
