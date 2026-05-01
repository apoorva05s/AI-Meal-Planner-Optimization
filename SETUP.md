# Setup Instructions

## Quick Start (Windows)

### Option 1: Using Batch Scripts (Easiest)

1. **Double-click `start-all.bat`**
   - This will start both backend and frontend servers automatically
   - Backend will be available at http://localhost:8000
   - Frontend will be available at http://localhost:3000

### Option 2: Manual Setup

#### Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Create and activate virtual environment**:
   ```bash
   python -m venv venv
   venv\Scripts\activate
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
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

#### Frontend Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

### Option 3: Using Docker

1. **Make sure Docker Desktop is running**

2. **Build and start services**:
   ```bash
   docker-compose up --build
   ```

3. **Access the application**:
   - Frontend: http://localhost:3000
   - Backend: http://localhost:8000
   - API Docs: http://localhost:8000/docs

## Troubleshooting

### Backend Issues

- **Port 8000 already in use**: Change the port in `uvicorn` command or kill the process using port 8000
- **Database errors**: Delete `backend/data/meal_planner.db` and run `python seed_recipes.py` again
- **Module not found**: Make sure virtual environment is activated and dependencies are installed

### Frontend Issues

- **Port 3000 already in use**: Change the port in `vite.config.ts` or kill the process using port 3000
- **API connection errors**: Make sure backend is running and check `VITE_API_URL` in `.env` file
- **Build errors**: Delete `node_modules` and run `npm install` again

### Docker Issues

- **Docker Desktop not running**: Start Docker Desktop application
- **Build failures**: Check Docker logs with `docker-compose logs`
- **Port conflicts**: Modify ports in `docker-compose.yml`

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:8000
DATABASE_URL=sqlite:///./data/meal_planner.db
```

## Testing the Application

1. Open http://localhost:3000 in your browser
2. Click "Get Started"
3. Fill in your user profile (allergens, dietary preferences, health constraints)
4. Add pantry items (optional)
5. Click "Generate Optimal Meal Plans"
6. View the results and select a meal plan

## API Documentation

Once the backend is running, visit http://localhost:8000/docs for interactive API documentation.

