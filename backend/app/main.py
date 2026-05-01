from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import meal_plans, recipes, users
from app.database import engine, Base

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Meal Planner Optimization API",
    description="Backend API for AI-powered meal planning with multi-objective optimization",
    version="1.0.0"
)

# CORS middleware - Allow all origins for development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,  # Set to False when using allow_origins=["*"]
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["*"],
)

# Include routers
app.include_router(meal_plans.router, prefix="/api/meal-plans", tags=["meal-plans"])
app.include_router(recipes.router, prefix="/api/recipes", tags=["recipes"])
app.include_router(users.router, prefix="/api/users", tags=["users"])

@app.get("/")
async def root():
    return {"message": "AI Meal Planner Optimization API", "status": "running"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

