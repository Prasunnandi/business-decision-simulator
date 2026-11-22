from fastapi import APIRouter
from typing import List
from app.models.schemas import ExpansionSimulationRequest, ExpansionSimulationResponse, CustomerSegment
from app.services.simulator import run_business_expansion_simulation

router = APIRouter(prefix="/api/v1/decision-simulator", tags=["Decision Simulator"])

@router.post("/simulate-expansion", response_model=ExpansionSimulationResponse)
def simulate_expansion(req: ExpansionSimulationRequest):
    return run_business_expansion_simulation(req)

@router.get("/customer-segments", response_model=List[CustomerSegment])
def get_customer_segments():
    return [
        CustomerSegment(
            segment_name="Champions (High LTV / Low Churn)",
            user_count=4850,
            avg_order_value=142.50,
            repeat_purchase_rate_pct=88.4,
            churn_probability_pct=4.2,
            lifetime_value=2450.00,
            retention_health="EXCELLENT"
        ),
        CustomerSegment(
            segment_name="Loyal Core Customers",
            user_count=12300,
            avg_order_value=84.00,
            repeat_purchase_rate_pct=64.1,
            churn_probability_pct=11.5,
            lifetime_value=1280.00,
            retention_health="HEALTHY"
        ),
        CustomerSegment(
            segment_name="At-Risk / Price-Sensitive",
            user_count=7900,
            avg_order_value=52.00,
            repeat_purchase_rate_pct=28.7,
            churn_probability_pct=34.8,
            lifetime_value=410.00,
            retention_health="WARNING"
        ),
        CustomerSegment(
            segment_name="Hibernating / Dormant",
            user_count=6100,
            avg_order_value=38.00,
            repeat_purchase_rate_pct=8.2,
            churn_probability_pct=62.4,
            lifetime_value=140.00,
            retention_health="CRITICAL"
        )
    ]

@router.get("/price-elasticity")
def get_price_elasticity():
    return {
        "current_price": 85.0,
        "elasticity_coefficient": -1.35,
        "optimal_revenue_price_point": 79.50,
        "max_profit_price_point": 89.00,
        "demand_curve_points": [
            {"price": 60, "projected_demand": 14200, "projected_revenue": 852000},
            {"price": 70, "projected_demand": 12400, "projected_revenue": 868000},
            {"price": 80, "projected_demand": 10900, "projected_revenue": 872000},
            {"price": 85, "projected_demand": 10100, "projected_revenue": 858500},
            {"price": 95, "projected_demand": 8500, "projected_revenue": 807500},
            {"price": 110, "projected_demand": 6400, "projected_revenue": 704000}
        ]
    }
