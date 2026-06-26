
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import random

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/sensor/live")
def sensor_live():

    return {
        "temperature": random.randint(25,40),
        "humidity": random.randint(40,90),
        "status": "NORMAL"
    }