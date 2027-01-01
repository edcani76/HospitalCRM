
import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
  href?: string;
  attention?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  icon: Icon,
  trend,
  className,
  href,
  attention,
}) => {
  const content = (
    <div className={cn("medical-card h-full", attention && "border-l-4 border-amber-500", href && "hover:shadow-md transition-shadow cursor-pointer", className)}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="text-2xl font-bold text-medical-dark mt-1 tabular-nums">{value}</p>
          
          {trend && (
            <div className="flex items-center mt-2">
              <span
                className={cn(
                  "text-xs font-medium",
                  trend.isPositive ? "text-green-600" : "text-red-600"
                )}
              >
                {trend.isPositive ? "+" : "-"}{Math.abs(trend.value)}%
              </span>
              <span className="text-xs text-gray-500 ml-1">vs last month</span>
            </div>
          )}
        </div>
        
        <div className="flex flex-col items-end gap-2 shrink-0">
        <div className="p-3 rounded-full bg-medical-light" aria-hidden="true">
          <Icon className="h-5 w-5 text-medical-primary" />
        </div>
        {href && <ArrowRight size={16} className="text-gray-400" aria-hidden="true" />}
        </div>
      </div>
      {attention && <p className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-amber-700"><AlertTriangle size={13}/>{attention}</p>}
    </div>
  );
  return href ? <Link to={href} aria-label={`${title}: ${value}. Open list`} className="block h-full">{content}</Link> : content;
};

export default StatsCard;
