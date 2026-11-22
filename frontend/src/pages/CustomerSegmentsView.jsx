import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Users, Heart, AlertTriangle, ShieldCheck, DollarSign } from 'lucide-react';

export default function CustomerSegmentsView() {
  const [segments, setSegments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await api.getCustomerSegments();
      setSegments(data || []);
      setLoading(false);
    }
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <Users className="h-5 w-5 text-emerald-400" /> Customer Segmentation & Lifetime Value Lab
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          RFM behavioral cohorts, churn vulnerability modeling, and retention lifetime values.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {segments.map((seg, i) => {
          const isExcellent = seg.retention_health === 'EXCELLENT';
          const isWarning = seg.retention_health === 'WARNING';
          const isCritical = seg.retention_health === 'CRITICAL';

          return (
            <div key={i} className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                    isExcellent ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                    isWarning ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                    isCritical ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
                    'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                  }`}>
                    {seg.retention_health}
                  </span>
                  <span className="text-xs font-mono font-bold text-white">{seg.user_count?.toLocaleString()} Users</span>
                </div>
                <h3 className="text-sm font-bold text-white mt-2.5">{seg.segment_name}</h3>
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-800 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Avg Order Value:</span>
                  <span className="font-mono text-slate-200 font-semibold">${seg.avg_order_value}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Repeat Purchase Rate:</span>
                  <span className="font-mono text-emerald-400 font-semibold">{seg.repeat_purchase_rate_pct}%</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Churn Risk Probability:</span>
                  <span className="font-mono text-rose-400 font-semibold">{seg.churn_probability_pct}%</span>
                </div>
                <div className="flex justify-between text-slate-400 pt-2 border-t border-slate-800">
                  <span>Customer LTV:</span>
                  <span className="font-mono text-emerald-400 font-extrabold text-sm">${seg.lifetime_value?.toLocaleString()}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
