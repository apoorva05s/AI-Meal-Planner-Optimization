#!/bin/bash

# Wait for database to be ready
echo "Waiting for database..."
sleep 2

# Seed recipes if database is empty
echo "Seeding recipes..."
python seed_recipes.py

# Start the server
echo "Starting FastAPI server..."
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload

