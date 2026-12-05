import type { ReactNode } from 'react';
import './Tag.css';

interface TagProps {
  children: ReactNode;
  variant?: 'default' | 'subtle' | 'outline';
}

export function Tag({ children, variant = 'default' }: TagProps) {
  return <span className={`editorial-tag editorial-tag--${variant}`}>{children}</span>;
}
