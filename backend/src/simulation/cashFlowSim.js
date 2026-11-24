/**
 * Stochastic Monte Carlo Cash Flow Forecast Engine
 * Executes 10,000 simulations using Geometric Brownian Motion (GBM) / Log-Normal revenue trajectories
 * to model cash runway, insolvency risk, and liquidity percentiles.
 */

export class CashFlowSimulator {
  /**
   * @param {Object} [options]
   * @param {number} [options.iterations=10000] - Number of Monte Carlo paths
   * @param {number} [options.horizonMonths=12] - Forward projection period
   */
  constructor(options = {}) {
    this.iterations = options.iterations || 10000;
    this.horizonMonths = options.horizonMonths || 12;
  }

  /**
   * Run stochastic cash flow forecast
   * @param {Object} params
   * @param {number} params.startingCash - Initial cash balance in treasury
   * @param {number} params.baseMonthlyRevenue - Month 0 baseline revenue
   * @param {number} params.monthlyGrowthMean - Expected monthly revenue drift (\mu, e.g. 0.05 for 5% MoM)
   * @param {number} params.revenueVolatility - Monthly revenue standard deviation (\sigma, e.g. 0.15)
   * @param {number} params.fixedMonthlyBurn - Fixed OPEX (salaries, leases, software)
   * @param {number} [params.variableCostRatio=0.3] - COGS as a percentage of revenue
   * @returns {Object} Comprehensive liquidity forecast and insolvency risk analysis
   */
  simulate(params) {
    const {
      startingCash,
      baseMonthlyRevenue,
      monthlyGrowthMean,
      revenueVolatility,
      fixedMonthlyBurn,
      variableCostRatio = 0.3
    } = params;

    const pathsEndingCash = new Array(this.iterations);
    let insolvencyCount = 0;
    const insolvencyMonths = [];

    // Monthly percentile tracking buffers
    const monthlyCashSnapshots = Array.from({ length: this.horizonMonths }, () => []);

    for (let i = 0; i < this.iterations; i++) {
      let currentCash = startingCash;
      let currentRevenue = baseMonthlyRevenue;
      let wentInsolvent = false;
      let insolvencyMonth = null;

      for (let m = 0; m < this.horizonMonths; m++) {
        // Standard normal random variable Z via Box-Muller
        const u1 = Math.max(1e-7, Math.random());
        const u2 = Math.random();
        const z = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);

        // Geometric Brownian Motion step: log-normal revenue drift
        const drift = monthlyGrowthMean - 0.5 * Math.pow(revenueVolatility, 2);
        const shock = revenueVolatility * z;
        currentRevenue = currentRevenue * Math.exp(drift + shock);

        const totalExpenses = fixedMonthlyBurn + (currentRevenue * variableCostRatio);
        const netCashFlow = currentRevenue - totalExpenses;
        currentCash += netCashFlow;

        if (currentCash <= 0 && !wentInsolvent) {
          wentInsolvent = true;
          insolvencyMonth = m + 1;
        }

        monthlyCashSnapshots[m].push(currentCash);
      }

      pathsEndingCash[i] = currentCash;
      if (wentInsolvent) {
        insolvencyCount++;
        insolvencyMonths.push(insolvencyMonth);
      }
    }

    // Sort ending balances for empirical percentiles
    pathsEndingCash.sort((a, b) => a - b);

    const p10Ending = pathsEndingCash[Math.floor(this.iterations * 0.10)];
    const p50Ending = pathsEndingCash[Math.floor(this.iterations * 0.50)];
    const p90Ending = pathsEndingCash[Math.floor(this.iterations * 0.90)];
    const var95 = startingCash - pathsEndingCash[Math.floor(this.iterations * 0.05)];

    const insolvencyRiskPct = Number(((insolvencyCount / this.iterations) * 100).toFixed(2));

    // Calculate month-by-month trajectory percentiles
    const monthlyTrajectory = monthlyCashSnapshots.map((monthVals, idx) => {
      monthVals.sort((a, b) => a - b);
      return {
        month: idx + 1,
        p10Cash: Math.round(monthVals[Math.floor(this.iterations * 0.10)]),
        p50Cash: Math.round(monthVals[Math.floor(this.iterations * 0.50)]),
        p90Cash: Math.round(monthVals[Math.floor(this.iterations * 0.90)]),
        insolvencyProbabilityPct: Number(((monthVals.filter(v => v <= 0).length / this.iterations) * 100).toFixed(2))
      };
    });

    return {
      simulationParameters: {
        iterations: this.iterations,
        horizonMonths: this.horizonMonths,
        startingCash,
        baseMonthlyRevenue,
        fixedMonthlyBurn
      },
      liquiditySummary: {
        p10EndingCash: Math.round(p10Ending),
        p50EndingCash: Math.round(p50Ending),
        p90EndingCash: Math.round(p90Ending),
        valueAtRisk95: Math.round(var95),
        insolvencyRiskPct,
        runwayStatus: insolvencyRiskPct > 20 ? 'HIGH_RISK_DEFICIT' : (insolvencyRiskPct > 5 ? 'MODERATE' : 'HEALTHY_SURPLUS')
      },
      monthlyTrajectory
    };
  }
}

export default CashFlowSimulator;
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CashFlowSimulator;
  module.exports.CashFlowSimulator = CashFlowSimulator;
}
