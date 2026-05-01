from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas import UserProfile, UserProfileCreate
from app.models import User as UserModel

router = APIRouter()

@router.post("/", response_model=UserProfile)
async def create_user_profile(
    profile: UserProfileCreate,
    db: Session = Depends(get_db)
):
    """
    Create a new user profile
    """
    db_user = UserModel(
        allergens=profile.allergens,
        dietary_preference=profile.dietary_preference,
        health_constraints=profile.health_constraints
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@router.get("/{user_id}", response_model=UserProfile)
async def get_user_profile(
    user_id: int,
    db: Session = Depends(get_db)
):
    """
    Get a user profile by ID
    """
    user = db.query(UserModel).filter(UserModel.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user

