import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { TrendingUp, DollarSign, Target, Sparkles } from 'lucide-react';

export default function PriceElasticityView() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const res = await api.getPriceElasticity();
      setData(res);
      setLoading(false);
    }
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-emerald-400" /> Price Intelligence & Demand Forecasting Lab
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Empirical price elasticity modeling and gross revenue optimization curves.
        </p>
      </div>

      {data && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="text-xs text-slate-400">Current Base Price</div>
            <div className="text-2xl font-bold text-white font-mono mt-1">${data.current_price}</div>
            <div className="text-[10px] text-slate-400 mt-1">Elasticity Coeff: {data.elasticity_coefficient} (Elastic)</div>
          </div>

          <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="text-xs text-slate-400">Optimal Gross Revenue Price</div>
            <div className="text-2xl font-bold text-emerald-400 font-mono mt-1">${data.optimal_revenue_price_point}</div>
            <div className="text-[10px] text-emerald-400 mt-1">Maximizes topline transaction volume</div>
          </div>

          <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="text-xs text-slate-400">Maximum Net Margin Price</div>
            <div className="text-2xl font-bold text-blue-400 font-mono mt-1">${data.max_profit_price_point}</div>
            <div className="text-[10px] text-blue-300 mt-1">Maximizes per-unit contribution margin</div>
          </div>
        </div>
      )}

      {/* Demand Curve Table */}
      {data?.demand_curve_points && (
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
            <Target className="h-4 w-4 text-emerald-400" /> Empirical Demand Curve & Projected Revenue Sensitivity
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
                  <th className="py-2.5 px-3">Price Point ($)</th>
                  <th className="py-2.5 px-3">Projected Annual Demand (Units)</th>
                  <th className="py-2.5 px-3">Projected Gross Revenue ($)</th>
                  <th className="py-2.5 px-3 text-right">Strategic Fit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {data.demand_curve_points.map((pt, i) => {
                  const isOptimal = pt.price === 80;
                  return (
                    <tr key={i} className={`hover:bg-slate-800/30 transition-colors ${isOptimal ? 'bg-emerald-950/20' : ''}`}>
                      <td className="py-3 px-3 font-mono font-bold text-white">${pt.price.toFixed(2)}</td>
                      <td className="py-3 px-3 font-mono text-slate-300">{pt.projected_demand.toLocaleString()} units</td>
                      <td className="py-3 px-3 font-mono font-bold text-emerald-400">${pt.projected_revenue.toLocaleString()}</td>
                      <td className="py-3 px-3 text-right">
                        {isOptimal ? (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                            Revenue Peak Point
                          </span>
                        ) : (
                          <span className="text-[10px] text-slate-500">Standard Tier</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
