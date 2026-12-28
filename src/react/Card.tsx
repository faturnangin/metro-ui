import React from 'react';
import { Badge } from './Badge';
import { Button } from './Button';

export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className = '',
  ...props
}) => <div className={`metro-card ${className}`} {...props} />;

export type ApprovalStatus = 'pending' | 'approved' | 'held' | 'cancelled';

export interface ApprovalCardProps {
  title: string;
  subtitle?: string;
  status: ApprovalStatus;
  statusLabel?: string;
  meta?: { label: string; value: string }[];
  body: string;
  onApprove?: () => void;
  onHold?: () => void;
  onReject?: () => void;
  approveLabel?: string;
  holdLabel?: string;
  rejectLabel?: string;
  className?: string;
}

const DEFAULT_BADGE: Record<
  ApprovalStatus,
  { variant: 'hot' | 'ok' | 'neutral' | 'bad'; label: string }
> = {
  pending: { variant: 'hot', label: 'Needs your OK' },
  approved: { variant: 'ok', label: 'Approved in preview' },
  held: { variant: 'neutral', label: 'Held in drafts' },
  cancelled: { variant: 'bad', label: 'Cancelled' },
};

export const ApprovalCard: React.FC<ApprovalCardProps> = ({
  title,
  subtitle,
  status,
  statusLabel,
  meta,
  body,
  onApprove,
  onHold,
  onReject,
  approveLabel = 'Send',
  holdLabel = 'Ask for changes',
  rejectLabel = "Don't send",
  className = '',
}) => {
  const badge = DEFAULT_BADGE[status];

  return (
    <div className={`metro-approval-card p-4 sm:p-5 ${className}`} data-status={status}>
      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
        <div>
          <h4 className="text-[0.98rem] font-semibold text-[var(--ink)]">{title}</h4>
          {subtitle && <p className="text-xs text-[var(--ink-3)] mt-0.5">{subtitle}</p>}
        </div>
        <Badge variant={badge.variant}>{statusLabel ?? badge.label}</Badge>
      </div>

      {meta && meta.length > 0 && (
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-xs mb-3">
          {meta.map((m) => (
            <React.Fragment key={m.label}>
              <dt className="text-[var(--ink-3)] font-medium">{m.label}</dt>
              <dd className="text-[var(--ink)]">{m.value}</dd>
            </React.Fragment>
          ))}
        </dl>
      )}

      <div className="rounded-[var(--r-page)] bg-[var(--sunken)] border border-[var(--line)] p-3 text-sm leading-relaxed text-[var(--ink)] mb-4">
        {body}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {onApprove && (
          <Button
            variant="primary"
            size="sm"
            onClick={onApprove}
            disabled={status === 'approved'}
          >
            {approveLabel}
          </Button>
        )}
        {onHold && (
          <Button variant="secondary" size="sm" onClick={onHold}>
            {holdLabel}
          </Button>
        )}
        {onReject && (
          <Button variant="ghost" size="sm" onClick={onReject}>
            {rejectLabel}
          </Button>
        )}
      </div>
    </div>
  );
};
