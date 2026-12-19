import {
  Droplets,
  Gauge,
  Flame,
  Clock,
  Coffee,
  Utensils,
  BedDouble,
  AlertTriangle,
  Stethoscope,
  Hand,
  Wind,
  Volume2,
} from 'lucide-react';
import { VisualStepType } from '../types/ai';

interface StepVisualProps {
  visualType: VisualStepType;
  stepNumber: number;
  timingOrAmount: string;
}

const VISUAL_CONFIG: Record<
  VisualStepType,
  {
    Icon: typeof Droplets;
    bg: string;
    ring: string;
    color: string;
  }
> = {
  water: {
    Icon: Droplets,
    bg: 'bg-[#EFF6FF]',
    ring: 'border-[#BFDBFE]',
    color: 'text-[#1D4ED8]',
  },
  measure: {
    Icon: Gauge,
    bg: 'bg-[#F0FDF4]',
    ring: 'border-[#BBF7D0]',
    color: 'text-[#15803D]',
  },
  boil: {
    Icon: Flame,
    bg: 'bg-[#FFF7ED]',
    ring: 'border-[#FED7AA]',
    color: 'text-[#C2410C]',
  },
  wait: {
    Icon: Clock,
    bg: 'bg-[#F8FAFC]',
    ring: 'border-[#CBD5E1]',
    color: 'text-[#334155]',
  },
  drink: {
    Icon: Coffee,
    bg: 'bg-[#F0FDF4]',
    ring: 'border-[#BBF7D0]',
    color: 'text-[#14532D]',
  },
  food: {
    Icon: Utensils,
    bg: 'bg-[#FEFCE8]',
    ring: 'border-[#FEF08A]',
    color: 'text-[#854D0E]',
  },
  rest: {
    Icon: BedDouble,
    bg: 'bg-[#F5F3FF]',
    ring: 'border-[#DDD6FE]',
    color: 'text-[#5B21B6]',
  },
  warning: {
    Icon: AlertTriangle,
    bg: 'bg-[#FEF2F2]',
    ring: 'border-[#FECACA]',
    color: 'text-[#B91C1C]',
  },
  doctor: {
    Icon: Stethoscope,
    bg: 'bg-[#EFF6FF]',
    ring: 'border-[#BFDBFE]',
    color: 'text-[#1E3A8A]',
  },
  rub: {
    Icon: Hand,
    bg: 'bg-[#FFFBEB]',
    ring: 'border-[#FDE68A]',
    color: 'text-[#92400E]',
  },
  steam: {
    Icon: Wind,
    bg: 'bg-[#ECFEFF]',
    ring: 'border-[#A5F3FC]',
    color: 'text-[#0E7490]',
  },
  gargle: {
    Icon: Volume2,
    bg: 'bg-[#F0FDFA]',
    ring: 'border-[#99F6E4]',
    color: 'text-[#0F766E]',
  },
};

export function StepVisual({ visualType, stepNumber, timingOrAmount }: StepVisualProps) {
  const cfg = VISUAL_CONFIG[visualType] || VISUAL_CONFIG.measure;
  const Icon = cfg.Icon;

  return (
    <div
      className={`rounded-lg border ${cfg.ring} ${cfg.bg} p-4 flex flex-col items-center justify-center text-center min-h-[128px] relative`}
    >
      <span className="font-mono text-[11px] font-semibold text-[#526056] tabular-nums absolute top-2.5 left-3">
        0{stepNumber}
      </span>

      <div
        className={`w-12 h-12 rounded-full bg-white border ${cfg.ring} flex items-center justify-center ${cfg.color} shadow-xs`}
      >
        <Icon className="w-6 h-6" aria-hidden="true" />
      </div>

      {timingOrAmount && (
        <p className={`mt-2.5 text-xs font-semibold ${cfg.color} max-w-[16ch] leading-snug`}>
          {timingOrAmount}
        </p>
      )}
    </div>
  );
}
