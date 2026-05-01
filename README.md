# AI Meal Planner Optimization

A complete full-stack application for AI-powered meal planning with multi-objective optimization using NSGA-II algorithm.

## Features

- **Two-Stage Optimization Pipeline**:
  - Stage 1: Rule-based safety layer for allergen filtering, dietary compliance, and health constraints
  - Stage 2: Multi-objective optimization using NSGA-II genetic algorithm

- **Four Optimization Objectives**:
  - Maximize Nutrition
  - Minimize Cost
  - Minimize Carbon Footprint
  - Minimize Food Waste

- **Explainable AI (XAI)**: Transparent explanations for each meal plan recommendation

- **Modern UI/UX**: Beautiful, responsive interface built with React and Tailwind CSS

## Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Radix UI components
- Recharts for visualizations

### Backend
- FastAPI
- SQLAlchemy (SQLite)
- NumPy, Pandas, scikit-learn
- Joblib for model loading

### ML Models
- NSGA-II optimization algorithm
- Safety layer models
- Surrogate models for fast predictions

## Project Structure

```
.
├── backend/              # FastAPI backend
│   ├── app/
│   │   ├── main.py       # FastAPI application
│   │   ├── database.py   # Database configuration
│   │   ├── models.py     # SQLAlchemy models
│   │   ├── schemas.py    # Pydantic schemas
│   │   ├── routers/      # API routes
│   │   └── services/     # Business logic
│   └── seed_recipes.py   # Database seeding script
├── src/                  # React frontend
│   ├── components/       # React components
│   ├── lib/              # Utilities and API client
│   └── data/             # Static data
├── models/               # Trained ML models
├── docker-compose.yml    # Docker orchestration
├── Dockerfile.backend    # Backend Docker image
└── Dockerfile.frontend   # Frontend Docker image
```

## Getting Started

### Prerequisites

- Docker and Docker Compose
- OR Node.js 20+ and Python 3.11+

### Using Docker (Recommended)

1. **Build and start all services**:
   ```bash
   docker-compose up --build
   ```

2. **Access the application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Docs: http://localhost:8000/docs

### Manual Setup

#### Backend

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Create virtual environment**:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Seed the database**:
   ```bash
   python seed_recipes.py
   ```

5. **Start the server**:
   ```bash
   uvicorn app.main:app --reload
   ```

#### Frontend

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

## API Endpoints

### Meal Plans
- `POST /api/meal-plans/generate` - Generate optimized meal plans

### Recipes
- `GET /api/recipes/` - Get all recipes
- `GET /api/recipes/{recipe_id}` - Get a specific recipe

### Users
- `POST /api/users/` - Create user profile
- `GET /api/users/{user_id}` - Get user profile

## Usage

1. **Set User Profile**: Enter allergens, dietary preferences, and health constraints
2. **Add Pantry Items**: Optionally add ingredients you already have
3. **Generate Meal Plans**: Run the optimization algorithm
4. **View Results**: Explore Pareto-optimal meal plans with detailed explanations

## Development

### Running Tests

```bash
# Backend tests
cd backend
pytest

# Frontend tests
npm test
```

### Code Formatting

```bash
# Backend
black backend/
isort backend/

# Frontend
npm run format
```

## License

MIT

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.
