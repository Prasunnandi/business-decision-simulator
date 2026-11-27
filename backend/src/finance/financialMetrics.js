/**
 * Net Present Value (NPV) & Internal Rate of Return (IRR) Financial Valuation Solver
 * Computes discounted cash flows, Newton-Raphson IRR convergence, Modified IRR (MIRR),
 * Profitability Index (PI), and discounted payback period for corporate capital budgeting.
 */

export class FinancialMetricsSolver {
  /**
   * @param {Object} [options]
   * @param {number} [options.defaultDiscountRate=0.10] - Default annual discount rate (10% WACC)
   * @param {number} [options.maxIterations=100] - Newton-Raphson max iterations
   * @param {number} [options.tolerance=1e-7] - Numerical convergence tolerance
   */
  constructor(options = {}) {
    this.defaultDiscountRate = options.defaultDiscountRate ?? 0.10;
    this.maxIterations = options.maxIterations || 100;
    this.tolerance = options.tolerance || 1e-7;
  }

  /**
   * Calculate Net Present Value (NPV) for a series of periodic cash flows
   * NPV = \sum_{t=0}^n \frac{CF_t}{(1 + r)^t}
   * @param {Array<number>} cashFlows - Cash flow array [CF0, CF1, CF2, ..., CFn] where CF0 is usually negative
   * @param {number} [discountRate=0.10] - Periodic discount rate (e.g. 0.10 for 10%)
   * @returns {number} Net Present Value in currency units
   */
  calculateNpv(cashFlows, discountRate = this.defaultDiscountRate) {
    if (!cashFlows || cashFlows.length === 0) return 0;
    const r = Number(discountRate);
    if (r <= -1.0) throw new Error('Discount rate must be strictly greater than -1.0 (-100%)');

    let npv = 0;
    for (let t = 0; t < cashFlows.length; t++) {
      npv += cashFlows[t] / Math.pow(1 + r, t);
    }
    return Number(npv.toFixed(2));
  }

  /**
   * First derivative of NPV with respect to discount rate r
   * d(NPV)/dr = -\sum_{t=1}^n \frac{t \cdot CF_t}{(1 + r)^{t + 1}}
   */
  _npvDerivative(cashFlows, r) {
    let deriv = 0;
    for (let t = 1; t < cashFlows.length; t++) {
      deriv -= (t * cashFlows[t]) / Math.pow(1 + r, t + 1);
    }
    return deriv;
  }

  /**
   * Calculate Internal Rate of Return (IRR) using Newton-Raphson with bisection fallback
   * @param {Array<number>} cashFlows - Array of cash flows [CF0, CF1, ...]
   * @param {number} [guess=0.10] - Initial guess for IRR
   * @returns {number|null} IRR as decimal (e.g. 0.185 for 18.5%) or null if no convergence
   */
  calculateIrr(cashFlows, guess = 0.10) {
    if (!cashFlows || cashFlows.length < 2) {
      throw new Error('IRR requires at least 2 cash flow periods (initial outlay + returns)');
    }

    // Sanity check: must have at least one positive and one negative cash flow
    const hasPositive = cashFlows.some((cf) => cf > 0);
    const hasNegative = cashFlows.some((cf) => cf < 0);
    if (!hasPositive || !hasNegative) {
      return null; // IRR is mathematically undefined without sign changes
    }

    let r = guess;

    // 1. Try Newton-Raphson convergence
    for (let i = 0; i < this.maxIterations; i++) {
      const npv = this.calculateNpv(cashFlows, r);
      if (Math.abs(npv) < this.tolerance) {
        return Number(r.toFixed(6));
      }

      const deriv = this._npvDerivative(cashFlows, r);
      if (Math.abs(deriv) < 1e-12) break; // Slope near zero, switch to bisection

      const nextR = r - npv / deriv;

      // Restrict domain to realistic bounds (-0.9 to 10.0)
      if (nextR <= -0.99 || nextR > 20.0 || isNaN(nextR)) {
        break; // Diverged, switch to bisection
      }

      if (Math.abs(nextR - r) < this.tolerance) {
        return Number(nextR.toFixed(6));
      }
      r = nextR;
    }

    // 2. Fallback: Bisection search over [-0.95, 10.0]
    let low = -0.95;
    let high = 5.0;
    let npvLow = this.calculateNpv(cashFlows, low);
    let npvHigh = this.calculateNpv(cashFlows, high);

    // Expand upper bound if needed
    if (npvLow * npvHigh > 0) {
      high = 20.0;
      npvHigh = this.calculateNpv(cashFlows, high);
    }

    if (npvLow * npvHigh > 0) {
      return null; // No root found in bracket
    }

    for (let i = 0; i < 150; i++) {
      const mid = (low + high) / 2.0;
      const npvMid = this.calculateNpv(cashFlows, mid);

      if (Math.abs(npvMid) < this.tolerance || (high - low) / 2.0 < this.tolerance) {
        return Number(mid.toFixed(6));
      }

      if (npvLow * npvMid < 0) {
        high = mid;
        npvHigh = npvMid;
      } else {
        low = mid;
        npvLow = npvMid;
      }
    }

    return Number(((low + high) / 2.0).toFixed(6));
  }

  /**
   * Calculate Modified Internal Rate of Return (MIRR)
   * MIRR resolves multiple root anomalies and assumes reinvestment at cost of capital
   * @param {Array<number>} cashFlows
   * @param {number} financeRate - Financing rate for negative cash flows (e.g. 0.08)
   * @param {number} reinvestRate - Reinvestment rate for positive cash flows (e.g. 0.12)
   */
  calculateMirr(cashFlows, financeRate = this.defaultDiscountRate, reinvestRate = this.defaultDiscountRate) {
    const n = cashFlows.length - 1;
    if (n < 1) return null;

    let pvNegative = 0;
    let fvPositive = 0;

    for (let t = 0; t <= n; t++) {
      const cf = cashFlows[t];
      if (cf < 0) {
        pvNegative += cf / Math.pow(1 + financeRate, t);
      } else if (cf > 0) {
        fvPositive += cf * Math.pow(1 + reinvestRate, n - t);
      }
    }

    if (pvNegative === 0 || fvPositive === 0) return null;

    const mirr = Math.pow(-fvPositive / pvNegative, 1 / n) - 1;
    return Number(mirr.toFixed(6));
  }

  /**
   * Compute comprehensive capital budgeting appraisal
   * @param {Array<number>} cashFlows - [CF0 (outlay), CF1, CF2, ...]
   * @param {number} [hurdleRate=0.10] - Minimum acceptable rate of return (MARR)
   * @returns {Object} Complete investment appraisal metrics
   */
  evaluateProject(cashFlows, hurdleRate = this.defaultDiscountRate) {
    const initialOutlay = Math.abs(cashFlows[0] || 0);
    const npv = this.calculateNpv(cashFlows, hurdleRate);
    const irr = this.calculateIrr(cashFlows);
    const mirr = this.calculateMirr(cashFlows, hurdleRate, hurdleRate);

    // Profitability Index (PI) = (NPV + Outlay) / Outlay
    const profitabilityIndex = initialOutlay > 0 ? Number(((npv + initialOutlay) / initialOutlay).toFixed(3)) : null;

    // Discounted Payback Period
    let cumulativeDcf = 0;
    let discountedPaybackYears = null;

    for (let t = 0; t < cashFlows.length; t++) {
      const dcf = cashFlows[t] / Math.pow(1 + hurdleRate, t);
      const prevCum = cumulativeDcf;
      cumulativeDcf += dcf;

      if (prevCum < 0 && cumulativeDcf >= 0 && t > 0) {
        const fraction = Math.abs(prevCum) / dcf;
        discountedPaybackYears = Number(((t - 1) + fraction).toFixed(2));
        break;
      }
    }

    const isAccepted = npv > 0 && (irr !== null ? irr >= hurdleRate : true);

    return {
      cashFlows,
      hurdleRatePct: Number((hurdleRate * 100).toFixed(2)),
      npvUsd: npv,
      irrPct: irr !== null ? Number((irr * 100).toFixed(2)) : null,
      mirrPct: mirr !== null ? Number((mirr * 100).toFixed(2)) : null,
      profitabilityIndex,
      discountedPaybackYears,
      isAccepted,
      recommendation: isAccepted
        ? `ACCEPT: Project generates positive net present value (+$${npv.toLocaleString()}) and exceeds hurdle rate (${hurdleRate * 100}%).`
        : `REJECT: Project fails to meet hurdle rate or produces negative NPV ($${npv.toLocaleString()}).`
    };
  }
}

// Dual ESM & CommonJS compatibility
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    FinancialMetricsSolver
  };
}

export default FinancialMetricsSolver;
