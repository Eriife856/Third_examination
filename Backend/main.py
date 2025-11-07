from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware  
from dotenv import load_dotenv
from pydantic import BaseModel, Field, EmailStr
from sqlalchemy import text
from database import db
import bcrypt
import os

load_dotenv()

app = FastAPI(title="Prep backend execution", version="1.0.0")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "This is my API"}


# --- Signup Model ---
class SignUp(BaseModel):
    name: str = Field(..., example="Ojo Fopefoluwa")
    email: EmailStr = Field(..., example="ojodorcas@gmail.com")
    password: str = Field(..., example="eriife123")


@app.post("/signup")
def sign_up(input: SignUp):
    try:
        # Check if user exists
        check_query = text("""
            SELECT * FROM users_table WHERE email = :email                         
        """)
        existing = db.execute(check_query, {"email": input.email}).fetchone()

        if existing:
            raise HTTPException(status_code=400, detail="User already exists! Try logging in.")

        # Hash password and decode for DB storage
        salt = bcrypt.gensalt()
        hashed_password = bcrypt.hashpw(input.password.encode("utf-8"), salt).decode("utf-8")

        # Insert new user
        add_user_query = text("""
            INSERT INTO users_table(name, email, password)
            VALUES (:name, :email, :password)
        """)

        db.execute(
            add_user_query,
            {"name": input.name, "email": input.email, "password": hashed_password},
        )
        db.commit()

        return {
            "message": "User added successfully",
            "data": {"name": input.name, "email": input.email},
        }

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# --- Login Model ---
class Login(BaseModel):
    email: EmailStr = Field(..., example="ojodorcas@gmail.com")
    password: str = Field(..., example="eriife123")


@app.post("/login")
def login(input: Login):
    try:
        # Fetch user
        login_query = text("""
            SELECT * FROM users_table WHERE email = :email
        """)
        result = db.execute(login_query, {"email": input.email}).mappings().fetchone()

        if not result:
            raise HTTPException(status_code=400, detail="Invalid email or password.")

        stored_password = result["password"]

        
        verified_password = bcrypt.checkpw(
            input.password.encode("utf-8"), stored_password.encode("utf-8")
        )

        if not verified_password:
            raise HTTPException(status_code=401, detail="Invalid email or password.")

        return {"message": "Login Successful"}

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))



@app.get("/states")
def states():
    try:
        get_states = text("SELECT * FROM products_table")
        result = db.execute(get_states).mappings().all()
        
        if not result:
            return {"message": "No states yet. Try again later."}

        return {"states": result}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
