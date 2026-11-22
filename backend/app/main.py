from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers.analytics import router as analytics_router

app = FastAPI(
    title="Business Intelligence & Expansion Decision Simulator API",
    description="Simulate business expansion decisions using customer demand, pricing, competition, expenses and projected profitability.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analytics_router)

@app.get("/")
def root():
    return {
        "service": "Business Intelligence & Expansion Decision Simulator API",
        "status": "UP",
        "docs": "/docs"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
