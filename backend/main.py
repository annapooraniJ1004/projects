from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from models import User, Provider

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

users = []

class UserRegister(BaseModel):
    name: str
    email: str
    password: str

class UserLogin(BaseModel):
    email: str
    password: str

@app.get("/")
def home():
    return {"message": "BeautyConnect API Running"}

@app.post("/register")
def register(user: UserRegister):

    for u in users:
        if u["email"] == user.email:
            raise HTTPException(
                status_code=400,
                detail="Email already exists"
            )

    users.append(
        {
            "name": user.name,
            "email": user.email,
            "password": user.password
        }
    )

    return {
        "message": "Registration Successful"
    }

@app.post("/login")
def login(user: UserLogin):

    for u in users:

        if (
            u["email"] == user.email
            and
            u["password"] == user.password
        ):
            return {
                "message": "Login Successful"
            }

    raise HTTPException(
        status_code=401,
        detail="Invalid Credentials"
    )

@app.get("/providers")
def get_providers(
    db: Session = Depends(get_db)
):

    providers =
        db.query(
            Provider
        ).all()

    return providers


@app.get("/seed")
def seed(
    db: Session = Depends(get_db)
):

    if db.query(
        Provider
    ).count() > 0:

        return {
            "message":
            "Already seeded"
        }

    providers = [

        Provider(
            name="Priya Makeup Studio",
            service="Bridal Makeup",
            rating=4.9,
            price=5000,
            location="Chennai",
            image="https://via.placeholder.com/300"
        ),

        Provider(
            name="Lakshmi Mehndi Art",
            service="Mehndi Design",
            rating=4.8,
            price=2500,
            location="Madurai",
            image="https://via.placeholder.com/300"
        ),

        Provider(
            name="Beauty Queen Salon",
            service="Hair Styling",
            rating=4.7,
            price=3000,
            location="Coimbatore",
            image="https://via.placeholder.com/300"
        )

    ]

    db.add_all(providers)

    db.commit()

    return {
        "message":
        "Providers Added"
    }