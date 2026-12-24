import type { CSSProperties, ReactNode } from 'react';

interface WindowProps {
  title: ReactNode;
  meta?: ReactNode;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export function Window({ title, meta, className = '', style, children }: WindowProps) {
  return (
    <div className={`window ${className}`} style={style}>
      <div className="window-bar">
        <span className="window-dots" aria-hidden="true">
          <i /><i /><i />
        </span>
        <h3 className="window-title">{title}</h3>
        {meta && <span className="window-meta">{meta}</span>}
      </div>
      {children}
    </div>
  );
}
