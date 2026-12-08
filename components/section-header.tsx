import type { ReactNode } from 'react';

type SectionHeaderProps = {
  title: string;
  index?: string;
  id?: string;
  action?: ReactNode;
};

export function SectionHeader({ title, index, id, action }: SectionHeaderProps) {
  return (
    <header className="section-header">
      {index && (
        <span className="section-index" aria-hidden="true">
          {index}
        </span>
      )}
      <h2 id={id}>{title}</h2>
      <span className="section-rule" aria-hidden="true" />
      {action}
    </header>
  );
}
