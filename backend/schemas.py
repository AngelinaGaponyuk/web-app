from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class User(BaseModel):
    username: str
    email: str
    is_superuser: bool
    password: str
    
class Login(BaseModel):
	username: str
	password: str

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    id: Optional[int] = None
    username: Optional[str] = None
    email: Optional[str] = None
    is_superuser: Optional[bool] = None

class Application(BaseModel):
    user_id: int
    fio: str
    company: str
    address: str
    email: str
    phone: str
    status: Optional[str] = "under consideration"
    created_at: Optional[datetime] = None