import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { 
  Zap, 
  TrendingUp, 
  DollarSign, 
  Users, 
  AlertTriangle, 
  CheckCircle2, 
  Sparkles, 
  Sliders, 
  Building, 
  PieChart,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export default function ExpansionSimulator() {
  const [marketName, setMarketName] = useState('Austin Metro Expansion');
  const [targetPopulation, setTargetPopulation] = useState(500000);
  const [competitorDensity, setCompetitorDensity] = useState(3);
  const [unitPrice, setUnitPrice] = useState(85.0);
  const [unitCogs, setUnitCogs] = useState(32.0);
  const [initialCapex, setInitialCapex] = useState(250000);
  const [monthlyOpex, setMonthlyOpex] = useState(28000);
  const [marketingBudgetMonthly, setMarketingBudgetMonthly] = useState(12000);

  const [simulationResult, setSimulationResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    runSim();
  }, []);

  const runSim = async () => {
    setLoading(true);
    try {
      const payload = {
        market_name: marketName,
        target_population: Number(targetPopulation),
        competitor_density_score: Number(competitorDensity),
        unit_price: Number(unitPrice),
        unit_cogs: Number(unitCogs),
        initial_capex: Number(initialCapex),
        monthly_opex: Number(monthlyOpex),
        marketing_budget_monthly: Number(marketingBudgetMonthly)
      };
      const res = await api.simulateExpansion(payload);
      setSimulationResult(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const baseScenario = simulationResult?.scenarios?.find(s => s.scenario_type === 'BASE_CASE');

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-emerald-950/20 to-slate-900 border border-emerald-500/30 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-full bg-emerald-500/5 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                <Zap className="h-3 w-3" /> Standout Flagship Feature
              </span>
              <span className="text-xs text-slate-400">Monte Carlo & Pro-Forma Financial Engine</span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Business Expansion & Market Viability Decision Simulator
            </h2>
            <p className="text-xs text-slate-400 max-w-2xl mt-1">
              Simulates new-market entry decisions across customer demand, pricing power, competitor density, CAPEX/OPEX structures, and 3-year projected profitability.
            </p>
          </div>
          <button
            onClick={runSim}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 flex items-center gap-2 transition-all disabled:opacity-50 shrink-0"
          >
            <Sparkles className="h-4 w-4" />
            {loading ? 'Simulating...' : 'Run Simulation'}
          </button>
        </div>
      </div>

      {/* Simulator Parameters Panel */}
      <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
            <Sliders className="h-4 w-4" /> Expansion Decision Variables & Cost Assumptions
          </span>
          <span className="text-xs text-slate-400 font-mono">Real-Time DCF Model</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="text-[11px] font-semibold text-slate-400">Market / Territory Name</label>
            <input
              type="text"
              value={marketName}
              onChange={(e) => setMarketName(e.target.value)}
              className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500/60"
            />
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-400">Target Addressable Population</label>
            <input
              type="number"
              value={targetPopulation}
              onChange={(e) => setTargetPopulation(Number(e.target.value))}
              className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500/60 font-mono"
            />
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-400">
              Competitor Density (1=Low, 5=Saturated): <strong className="text-white">{competitorDensity}</strong>
            </label>
            <input
              type="range"
              min="1"
              max="5"
              step="1"
              value={competitorDensity}
              onChange={(e) => setCompetitorDensity(Number(e.target.value))}
              className="w-full mt-2 accent-emerald-500 cursor-pointer"
            />
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-400">Retail Unit Price ($)</label>
            <input
              type="number"
              step="0.5"
              value={unitPrice}
              onChange={(e) => setUnitPrice(Number(e.target.value))}
              className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500/60 font-mono"
            />
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-400">Unit COGS / Direct Cost ($)</label>
            <input
              type="number"
              step="0.5"
              value={unitCogs}
              onChange={(e) => setUnitCogs(Number(e.target.value))}
              className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500/60 font-mono"
            />
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-400">Initial Setup CAPEX ($)</label>
            <input
              type="number"
              step="5000"
              value={initialCapex}
              onChange={(e) => setInitialCapex(Number(e.target.value))}
              className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500/60 font-mono"
            />
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-400">Monthly Fixed OPEX ($)</label>
            <input
              type="number"
              step="1000"
              value={monthlyOpex}
              onChange={(e) => setMonthlyOpex(Number(e.target.value))}
              className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500/60 font-mono"
            />
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-400">Monthly Marketing Budget ($)</label>
            <input
              type="number"
              step="1000"
              value={marketingBudgetMonthly}
              onChange={(e) => setMarketingBudgetMonthly(Number(e.target.value))}
              className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500/60 font-mono"
            />
          </div>
        </div>
      </div>

      {/* Strategic Recommendation Callout */}
      {simulationResult && (
        <div className="p-5 rounded-2xl bg-emerald-950/30 border border-emerald-500/40 space-y-2">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
            <CheckCircle2 className="h-5 w-5" />
            <span>Strategic Expansion Recommendation</span>
          </div>
          <p className="text-sm font-semibold text-white">
            {simulationResult.strategic_verdict}
          </p>
          <div className="text-xs text-slate-400">
            Unit Contribution Margin: <strong className="text-emerald-300 font-mono">${simulationResult.unit_contribution_margin}</strong> ({simulationResult.contribution_margin_ratio}% gross margin ratio)
          </div>
        </div>
      )}

      {/* High-Level Scorecards */}
      {baseScenario && (
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="text-xs text-slate-400">Year 1 Net Profit (Base)</div>
            <div className="text-2xl font-bold text-white font-mono mt-1">
              ${baseScenario.year1_net_profit?.toLocaleString()}
            </div>
            <div className="text-[10px] text-emerald-400 mt-1">From ${baseScenario.year1_revenue?.toLocaleString()} Gross Rev</div>
          </div>

          <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="text-xs text-slate-400">CAPEX Payback Horizon</div>
            <div className="text-2xl font-bold text-white font-mono mt-1">
              {baseScenario.break_even_months} Months
            </div>
            <div className="text-[10px] text-slate-400 mt-1">To fully recoup ${initialCapex?.toLocaleString()} CAPEX</div>
          </div>

          <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="text-xs text-slate-400">3-Year Projected ROI</div>
            <div className="text-2xl font-bold text-emerald-400 font-mono mt-1">
              {baseScenario.three_year_roi_percent}%
            </div>
            <div className="text-[10px] text-slate-400 mt-1">Cumulative net capital return</div>
          </div>

          <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="text-xs text-slate-400">Estimated Market Share</div>
            <div className="text-2xl font-bold text-white font-mono mt-1">
              {baseScenario.market_share_percent}%
            </div>
            <div className="text-[10px] text-slate-400 mt-1">~{Math.round(targetPopulation * (baseScenario.market_share_percent / 100))} Customers</div>
          </div>
        </div>
      )}

      {/* Multi-Scenario Comparison Matrix */}
      {simulationResult && (
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <PieChart className="h-4 w-4 text-emerald-400" /> Multi-Scenario Pro-Forma Comparison (Conservative vs Base vs Aggressive)
            </span>
            <span className="text-xs text-slate-400 font-mono">P10 • P50 • P90 Models</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {simulationResult.scenarios.map((sc) => {
              const isBase = sc.scenario_type === 'BASE_CASE';
              const isAgg = sc.scenario_type === 'AGGRESSIVE';
              return (
                <div
                  key={sc.scenario_type}
                  className={`p-5 rounded-xl border space-y-3 ${
                    isBase
                      ? 'bg-slate-950 border-emerald-500/60 shadow-lg shadow-emerald-950/30'
                      : 'bg-slate-950/60 border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                    <span className="font-bold text-xs text-white uppercase tracking-wider">
                      {sc.scenario_type.replace('_', ' ')}
                    </span>
                    <span className="font-mono text-xs text-emerald-400 font-bold">
                      {sc.market_share_percent}% Share
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between text-slate-400">
                      <span>Year 1 Revenue:</span>
                      <span className="font-mono text-slate-200 font-semibold">${sc.year1_revenue?.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Year 1 Net Income:</span>
                      <span className={`font-mono font-bold ${sc.year1_net_profit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        ${sc.year1_net_profit?.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Year 2 Net Income:</span>
                      <span className="font-mono text-slate-200 font-semibold">${sc.year2_net_profit?.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Year 3 Net Income:</span>
                      <span className="font-mono text-slate-200 font-semibold">${sc.year3_net_profit?.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-slate-400 pt-2 border-t border-slate-800">
                      <span>Break-Even Horizon:</span>
                      <span className="font-mono text-white font-bold">{sc.break_even_months} Months</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>3-Year ROI:</span>
                      <span className="font-mono text-emerald-400 font-extrabold">{sc.three_year_roi_percent}%</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Risks & Sensitivities */}
      {simulationResult && simulationResult.risk_assessment?.length > 0 && (
        <div className="p-5 rounded-2xl bg-amber-950/20 border border-amber-500/40 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
            <AlertTriangle className="h-4 w-4" /> Expansion Risk Factors & Sensitivities
          </div>
          <div className="space-y-1.5">
            {simulationResult.risk_assessment.map((risk, i) => (
              <div key={i} className="text-xs text-amber-200/90 flex items-start gap-2">
                <span className="text-amber-400 font-bold">•</span>
                <span>{risk}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
