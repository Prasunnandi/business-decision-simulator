import React, { useState, useMemo } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Layers,
  Sliders,
  DollarSign,
  Activity,
  ArrowRight,
  Info,
  ChevronRight,
  Search,
  Filter,
  BarChart3
} from 'lucide-react';

const DEFAULT_SENSITIVITY_VARIABLES = [
  {
    id: 'var-arpu',
    name: 'Average Revenue Per User (ARPU)',
    category: 'Revenue',
    baseValue: '$1,200/yr',
    lowInput: '$960 (-20%)',
    highInput: '$1,440 (+20%)',
    lowNpv: 3120000,
    highNpv: 6580000,
    description: 'Blended annual contract value across enterprise and mid-market tiers.'
  },
  {
    id: 'var-churn',
    name: 'Annual Customer Churn Rate',
    category: 'Retention',
    baseValue: '6.5%',
    lowInput: '9.5% (+300 bps)',
    highInput: '3.5% (-300 bps)',
    lowNpv: 3380000,
    highNpv: 6320000,
    description: 'Logo churn probability factoring expansion net revenue retention.'
  },
  {
    id: 'var-cac',
    name: 'Customer Acquisition Cost (CAC)',
    category: 'Acquisition',
    baseValue: '$6,400',
    lowInput: '$8,320 (+30%)',
    highInput: '$4,480 (-30%)',
    lowNpv: 3820000,
    highNpv: 5880000,
    description: 'Fully loaded sales & marketing spend per net new paying customer.'
  },
  {
    id: 'var-margin',
    name: 'Gross Margin (COGS)',
    category: 'Costs',
    baseValue: '78%',
    lowInput: '70% (-800 bps)',
    highInput: '86% (+800 bps)',
    lowNpv: 3950000,
    highNpv: 5750000,
    description: 'Cloud hosting, GPU inference compute, and payment gateway direct costs.'
  },
  {
    id: 'var-wacc',
    name: 'Discount Rate / WACC',
    category: 'Capital',
    baseValue: '12.0%',
    lowInput: '14.5% (+250 bps)',
    highInput: '9.5% (-250 bps)',
    lowNpv: 4180000,
    highNpv: 5520000,
    description: 'Weighted average cost of capital used to discount future cash flows.'
  },
  {
    id: 'var-quota',
    name: 'Sales Rep Quota Attainment',
    category: 'Sales',
    baseValue: '72%',
    lowInput: '55% (-1700 bps)',
    highInput: '89% (+1700 bps)',
    lowNpv: 4350000,
    highNpv: 5350000,
    description: 'Productivity rate of quota-carrying account executives.'
  }
];

export default function TornadoChart({
  baseNpv = 4850000,
  variables = DEFAULT_SENSITIVITY_VARIABLES,
  onSelectVariable
}) {
  const [selectedVarId, setSelectedVarId] = useState(variables[0]?.id || null);
  const [perturbationPct, setPerturbationPct] = useState(20);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Format currency helpers
  const fmt = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  // Sort variables by total swing (highNpv - lowNpv) to build the characteristic tornado shape
  const sortedVariables = useMemo(() => {
    const list = variables
      .filter(v => {
        const matchCat = selectedCategory === 'ALL' || v.category === selectedCategory;
        const matchSearch = !searchQuery || 
          v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          v.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCat && matchSearch;
      })
      .map(v => {
        const swing = Math.abs(v.highNpv - v.lowNpv);
        const downsideDelta = v.lowNpv - baseNpv;
        const upsideDelta = v.highNpv - baseNpv;
        return { ...v, swing, downsideDelta, upsideDelta };
      });

    // Largest swing at the top -> creates classic tornado visual
    return list.sort((a, b) => b.swing - a.swing);
  }, [variables, baseNpv, selectedCategory, searchQuery]);

  // Overall bounds for chart scale
  const chartBounds = useMemo(() => {
    let minNpv = baseNpv;
    let maxNpv = baseNpv;
    variables.forEach(v => {
      minNpv = Math.min(minNpv, v.lowNpv);
      maxNpv = Math.max(maxNpv, v.highNpv);
    });
    // Add 10% padding
    const padding = (maxNpv - minNpv) * 0.1;
    return {
      min: Math.max(0, minNpv - padding),
      max: maxNpv + padding
    };
  }, [variables, baseNpv]);

  const activeVariable = useMemo(() => {
    return variables.find(v => v.id === selectedVarId) || variables[0];
  }, [variables, selectedVarId]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6 text-slate-100">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-white flex items-center space-x-2">
              <span>Tornado Sensitivity Analysis</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono font-normal">
                NPV Valuation Swing
              </span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Ranked elasticity diagram evaluating high/low variable variance impact against Base Case NPV
            </p>
          </div>
        </div>

        {/* Base Case NPV Pill */}
        <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-xl text-right">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Base Case Model NPV</span>
          <span className="text-xl font-bold font-mono text-emerald-400">{fmt(baseNpv)}</span>
        </div>
      </div>

      {/* Controls & Category Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-2 bg-slate-950/60 border border-slate-800 px-3 py-1.5 rounded-xl flex-1 max-w-xs">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search key variable..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none outline-none text-slate-200 placeholder-slate-500 w-full text-xs font-mono"
          />
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1 bg-slate-950/60 border border-slate-800 p-1 rounded-xl">
            {['ALL', 'Revenue', 'Retention', 'Acquisition', 'Costs', 'Capital'].map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors ${
                  selectedCategory === cat 
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Tornado Chart Area */}
      <div className="space-y-4 bg-slate-950/60 border border-slate-800 rounded-xl p-5">
        {/* Scale Axis Markers */}
        <div className="flex justify-between text-[10px] font-mono text-slate-500 border-b border-slate-800/80 pb-2">
          <span>Worst-Case Floor ({fmt(chartBounds.min)})</span>
          <span className="text-emerald-400 font-bold">Baseline: {fmt(baseNpv)}</span>
          <span>Best-Case Ceiling ({fmt(chartBounds.max)})</span>
        </div>

        {/* Tornado Horizontal Bars */}
        <div className="space-y-3">
          {sortedVariables.map(v => {
            const isSelected = selectedVarId === v.id;
            const totalSpan = chartBounds.max - chartBounds.min;

            // Compute percentage positions along 0% - 100% axis
            const leftPct = ((v.lowNpv - chartBounds.min) / totalSpan) * 100;
            const rightPct = ((v.highNpv - chartBounds.min) / totalSpan) * 100;
            const basePct = ((baseNpv - chartBounds.min) / totalSpan) * 100;

            const downsideWidth = basePct - leftPct;
            const upsideWidth = rightPct - basePct;

            return (
              <div
                key={v.id}
                onClick={() => {
                  setSelectedVarId(v.id);
                  if (onSelectVariable) onSelectVariable(v);
                }}
                className={`p-2.5 rounded-lg border transition-all duration-150 cursor-pointer ${
                  isSelected 
                    ? 'bg-slate-900 border-emerald-500/50 ring-1 ring-emerald-500/30' 
                    : 'bg-slate-950/40 border-slate-800/60 hover:bg-slate-900/60'
                }`}
              >
                {/* Variable Label & Swings */}
                <div className="flex items-center justify-between text-xs mb-1.5 font-mono">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-slate-200">{v.name}</span>
                    <span className="text-[10px] text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded">
                      {v.baseValue}
                    </span>
                  </div>
                  <div className="text-[11px] font-bold text-slate-300">
                    Swing: <span className="text-emerald-400">{fmt(v.swing)}</span>
                  </div>
                </div>

                {/* Relative Horizontal Bar Container */}
                <div className="relative h-6 bg-slate-900 rounded-md overflow-hidden flex items-center">
                  {/* Vertical Baseline Guide */}
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-emerald-400/60 z-20"
                    style={{ left: `${basePct}%` }}
                  />

                  {/* Downside Red/Amber Bar (extends left from baseline) */}
                  <div
                    className="absolute top-1 bottom-1 bg-rose-500/30 border border-rose-500/50 rounded-l-md transition-all duration-300 flex items-center justify-start pl-2"
                    style={{
                      left: `${leftPct}%`,
                      width: `${downsideWidth}%`
                    }}
                  >
                    <span className="text-[9px] font-mono text-rose-300 font-bold truncate">
                      {fmt(v.lowNpv)}
                    </span>
                  </div>

                  {/* Upside Green Bar (extends right from baseline) */}
                  <div
                    className="absolute top-1 bottom-1 bg-emerald-500/30 border border-emerald-500/50 rounded-r-md transition-all duration-300 flex items-center justify-end pr-2"
                    style={{
                      left: `${basePct}%`,
                      width: `${upsideWidth}%`
                    }}
                  >
                    <span className="text-[9px] font-mono text-emerald-300 font-bold truncate">
                      {fmt(v.highNpv)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Variable Deep-Dive Inspection Card */}
      {activeVariable && (
        <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/80 space-y-3 text-xs">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <div className="flex items-center space-x-2">
              <span className="font-mono text-xs font-semibold text-emerald-400">{activeVariable.id}</span>
              <span className="text-slate-500">|</span>
              <span className="text-xs font-bold text-white">{activeVariable.name}</span>
            </div>
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
              {activeVariable.category}
            </span>
          </div>

          <p className="text-slate-300 text-[11px] leading-relaxed">
            {activeVariable.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono pt-1">
            <div className="bg-rose-500/10 border border-rose-500/30 p-2.5 rounded-lg text-rose-300">
              <div className="text-[10px] text-rose-400">Pessimistic Downside Case</div>
              <div className="text-sm font-bold mt-0.5">{fmt(activeVariable.lowNpv)}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Input: {activeVariable.lowInput}</div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-lg text-slate-300">
              <div className="text-[10px] text-slate-400">Current Baseline Model</div>
              <div className="text-sm font-bold text-white mt-0.5">{fmt(baseNpv)}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Input: {activeVariable.baseValue}</div>
            </div>

            <div className="bg-emerald-500/10 border border-emerald-500/30 p-2.5 rounded-lg text-emerald-300">
              <div className="text-[10px] text-emerald-400">Optimistic Upside Case</div>
              <div className="text-sm font-bold mt-0.5">{fmt(activeVariable.highNpv)}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Input: {activeVariable.highInput}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
