from sqlalchemy import Column, Integer, String, Float, JSON, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    allergens = Column(JSON, default=list)
    dietary_preference = Column(String, default="none")
    health_constraints = Column(JSON, default=list)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class PantryItem(Base):
    __tablename__ = "pantry_items"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    name = Column(String, index=True)
    quantity = Column(Float)
    unit = Column(String)
    expiration_date = Column(String)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class Recipe(Base):
    __tablename__ = "recipes"
    
    id = Column(String, primary_key=True, index=True)
    name = Column(String, index=True)
    ingredients = Column(JSON)
    nutrition = Column(JSON)
    dietary_tags = Column(JSON)
    prep_time = Column(Integer)
    servings = Column(Integer)
    instructions = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class MealPlan(Base):
    __tablename__ = "meal_plans"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    recipe_ids = Column(JSON)
    scores = Column(JSON)
    explanation = Column(Text)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

