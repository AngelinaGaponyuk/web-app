from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import OAuth2PasswordRequestForm
from service.jwttoken import create_access_token
from service.oauth import get_current_user

from database import conn
from schemas import User, Application, TokenData
from models import Users, Applications
from service.hashing import get_password_hash, verify_password

auth = APIRouter()

def rows_to_dict(rows):
    """Convert SQLAlchemy Row objects to list of dictionaries."""
    return [dict(row._mapping) for row in rows]

@auth.get("/users")
async def retrieve_all_user():
    return rows_to_dict(conn.execute(Users.select()).fetchall())

@auth.get("/user/{id}")
async def retrieve_one_user(id: int):
    return rows_to_dict(conn.execute(Users.select().where(Users.c.id == id)).fetchall())

@auth.patch("/user/{id}")
async def update_user_data(id: int, req: User):
    conn.execute(Users.update().values(
	    username = req.username,
        email = req.email,
    ).where(Users.c.id == id))
    return rows_to_dict(conn.execute(Users.select()).fetchall())

@auth.delete("/user/{id}")
async def delete_user_data(id: int):
    conn.execute(Users.delete().where(Users.c.id == id))
    return rows_to_dict(conn.execute(Users.select()).fetchall())

@auth.post('/register')
def create_user(req:User):
    conn.execute(Users.insert().values(
	    username = req.username,
        email = req.email,
        is_superuser = req.is_superuser,
	    password = get_password_hash(req.password)
    ))
    return rows_to_dict(conn.execute(Users.select()).fetchall())

@auth.post('/login')
def login(req:OAuth2PasswordRequestForm = Depends()):
    user = conn.execute(Users.select().where(Users.c.username == req.username)).fetchone();
    if not user:
        return {"error":f"No user found with this {req.username} username"}
    if not  verify_password(user[-1],req.password):
        return {"error":"Wrong Username or password"}
    access_token = create_access_token(data={"id": user[0], "username": user[1], "email": user[2], "is_superuser": user[3]})
    return {"access_token": access_token,"token_type": "bearer","id": user[0]}

@auth.get("/verify_token")
def read_root(current_user:TokenData = Depends(get_current_user)):
    return current_user

@auth.patch("/change_superuser/{id}")
def change_superuser(id: int, req: User):
    if req.is_superuser:
        conn.execute(Users.update().values(is_superuser = False).where(Users.c.id == id))
    else:
        conn.execute(Users.update().values(is_superuser = True).where(Users.c.id == id))
    return rows_to_dict(conn.execute(Users.select()).fetchall())

# Applications endpoints
@auth.post("/applications")
def create_application(req: Application, current_user: TokenData = Depends(get_current_user)):
    # Ensure user_id matches current user or admin? We'll allow any user_id for now.
    conn.execute(Applications.insert().values(
        user_id = req.user_id,
        fio = req.fio,
        company = req.company,
        address = req.address,
        email = req.email,
        phone = req.phone,
        status = req.status,
    ))
    return rows_to_dict(conn.execute(Applications.select()).fetchall())

@auth.get("/applications")
def get_all_applications(current_user: TokenData = Depends(get_current_user)):
    # Only admin can see all applications
    if not current_user.is_superuser:
        raise HTTPException(status_code=403, detail="Not authorized")
    return rows_to_dict(conn.execute(Applications.select()).fetchall())

@auth.get("/applications/user/{user_id}")
def get_applications_by_user(user_id: int, current_user: TokenData = Depends(get_current_user)):
    # Users can only see their own applications
    if not current_user.is_superuser and current_user.id != user_id:
        raise HTTPException(status_code=403, detail="Not authorized")
    return rows_to_dict(conn.execute(Applications.select().where(Applications.c.user_id == user_id)).fetchall())

@auth.patch("/applications/{id}")
def update_application_status(id: int, req: Application, current_user: TokenData = Depends(get_current_user)):
    # Only admin can update status
    if not current_user.is_superuser:
        raise HTTPException(status_code=403, detail="Not authorized")
    conn.execute(Applications.update().values(
        status = req.status
    ).where(Applications.c.id == id))
    return rows_to_dict(conn.execute(Applications.select()).fetchall())

@auth.delete("/applications/{id}")
def delete_application(id: int, current_user: TokenData = Depends(get_current_user)):
    # Only admin can delete
    if not current_user.is_superuser:
        raise HTTPException(status_code=403, detail="Not authorized")
    conn.execute(Applications.delete().where(Applications.c.id == id))
    return rows_to_dict(conn.execute(Applications.select()).fetchall())