import type { LucideIcon } from 'lucide-react';
import { ButtonHTMLAttributes, ReactNode } from 'react';

interface EmptyStateAction {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: EmptyStateAction;
  children?: ReactNode;
}

export function EmptyState({ icon: Icon, title, description, action, children }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center px-6 py-16 animate-fade-in">
      <div className="w-14 h-14 rounded-2xl bg-ink-900/60 border border-ink-800/60 flex items-center justify-center mb-5">
        <Icon className="w-7 h-7 text-ink-500" strokeWidth={1.5} />
      </div>
      <h3 className="text-lg font-semibold text-ink-100 mb-2">{title}</h3>
      {description && (
        <p className="text-sm text-ink-500 max-w-sm leading-relaxed mb-5">{description}</p>
      )}
      {action && (
        <button
          onClick={action.onClick}
          className={`btn ${action.variant === 'primary' ? 'btn-primary' : 'btn-secondary'} text-sm px-4 py-2`}
        >
          {action.label}
        </button>
      )}
      {children}
    </div>
  );
}
