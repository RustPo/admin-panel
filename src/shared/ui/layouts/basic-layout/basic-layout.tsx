import './basic-layout.scss';

export const BasicLayout: React.FC<{ children?: React.ReactNode }> = (
  props,
) => {
  return (
    <div className="basic-layout">
      <div className="basic-layout__content">{props.children}</div>;
    </div>
  );
};
