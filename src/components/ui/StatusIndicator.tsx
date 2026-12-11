import React from 'react';
import { CheckCircle2, Circle, Clock, PlayCircle } from 'lucide-react';
import { LearningStatus } from '../../types/careerpilot';

interface StatusIndicatorProps {
  status: LearningStatus;
  customLabel?: string;
}

export function StatusIndicator({ status, customLabel }: StatusIndicatorProps) {
  const config: Record<
    LearningStatus,
    { label: string; colorClass: string; Icon: React.ComponentType<{ className?: string }> }
  > = {
    completed: {
      label: customLabel ?? 'Completed',
      colorClass: 'text-[#16A34A]',
      Icon: CheckCircle2,
    },
    in_progress: {
      label: customLabel ?? 'In Progress',
      colorClass: 'text-[#4F46E5]',
      Icon: PlayCircle,
    },
    pending: {
      label: customLabel ?? 'Pending',
      colorClass: 'text-[#D97706]',
      Icon: Clock,
    },
    not_started: {
      label: customLabel ?? 'Not Started',
      colorClass: 'text-slate-500',
      Icon: Circle,
    },
  };

  const { label, colorClass, Icon } = config[status];

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap ${colorClass}`}>
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
