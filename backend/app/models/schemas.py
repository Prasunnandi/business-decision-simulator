from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

class ExpansionSimulationRequest(BaseModel):
    market_name: str = "Austin Metro Expansion"
    target_population: int = 500000
    competitor_density_score: int = Field(default=3, ge=1, le=5) # 1=low, 5=monopolistic/saturated
    unit_price: float = 85.0
    unit_cogs: float = 32.0
    initial_capex: float = 250000.0
    monthly_opex: float = 28000.0
    marketing_budget_monthly: float = 12000.0

class ScenarioProjection(BaseModel):
    scenario_type: str # "CONSERVATIVE", "BASE_CASE", "AGGRESSIVE"
    market_share_percent: float
    year1_revenue: float
    year1_net_profit: float
    year2_net_profit: float
    year3_net_profit: float
    break_even_months: int
    three_year_roi_percent: float

class ExpansionSimulationResponse(BaseModel):
    market_name: str
    target_population: int
    unit_contribution_margin: float
    contribution_margin_ratio: float
    scenarios: List[ScenarioProjection]
    strategic_verdict: str
    risk_assessment: List[str]
    sensitivity_factors: Dict[str, Any]

class CustomerSegment(BaseModel):
    segment_name: str
    user_count: int
    avg_order_value: float
    repeat_purchase_rate_pct: float
    churn_probability_pct: float
    lifetime_value: float
    retention_health: str
