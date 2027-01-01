import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface NeedsYouItem { label: string; count: number; detail: string; href: string; severity?: 'high'|'medium'|'low'; }
const NeedsYou: React.FC<{ roleLabel: string; items: NeedsYouItem[] }> = ({ roleLabel, items }) => {
  const active = items.filter(i => i.count > 0);
  return (
    <section aria-label={`Needs you — ${roleLabel}`} className="medical-card mb-6 !p-4">
      <div className="flex items-center justify-between gap-3 mb-3">
        <h2 className="text-base font-semibold text-medical-dark dark:text-foreground">Needs you <span className="text-xs font-medium text-gray-500">· {roleLabel}</span></h2>
        {active.length === 0
          ? <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700"><CheckCircle2 size={14}/> All clear</span>
          : <span className="text-xs font-semibold text-amber-700">{active.reduce((s,i)=>s+i.count,0)} item(s) need action</span>}
      </div>
      {active.length === 0 ? <p className="text-sm text-gray-500">Nothing waiting on you right now.</p> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {active.map(i => (
            <Link key={i.label} to={i.href} className={cn("group rounded-lg border p-3 min-h-[44px] hover:shadow-sm transition-shadow",
              i.severity==='high' ? "border-red-200 bg-red-50 dark:bg-red-950/30" : "border-amber-200 bg-amber-50 dark:bg-amber-950/30")}>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold"><AlertTriangle size={15} className={i.severity==='high'?'text-red-600':'text-amber-600'}/>{i.label}</span>
                <span className="text-xl font-bold tabular-nums">{i.count}</span>
              </div>
              <p className="text-xs text-gray-600 dark:text-muted-foreground mt-1">{i.detail}</p>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-medical-primary mt-2">Open <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform"/></span>
            </Link>))}
        </div>)}
    </section>
  );
};
export default NeedsYou;
