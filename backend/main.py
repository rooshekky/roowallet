
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

app = FastAPI()

FRONTEND_URL = os.getenv("FRONTEND_URL", "*")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL] if FRONTEND_URL != "*" else ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"status": "wallet backend running"}

@app.get("/wallet/balances")
def balances():
    return {
        "assets":[
            {"symbol":"BTC","amount":0.05},
            {"symbol":"ETH","amount":1.2},
            {"symbol":"USDT","amount":540}
        ]
    }
