import './title.scss';

export const Title: React.FC<{ children?: React.ReactNode }> = (props) => {
  return <h1 className="title">{props.children}</h1>;
};
