from fastapi import FastAPI, WebSocket
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from db import users, messages
from auth import login, register, verify

import datetime

app = FastAPI()

# ==========================================
# CORS (Allows HTML page to talk to FastAPI)
# ==========================================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==========================================
# USER MODEL
# ==========================================
class User(BaseModel):
    username: str
    password: str


# ==========================================
# REGISTER API
# ==========================================
@app.post("/register")
def register_api(user: User):

    result = register(user.username, user.password)

    return {
        "message": result
    }


# ==========================================
# LOGIN API
# ==========================================
@app.post("/login")
def login_api(user: User):

    token = login(user.username, user.password)

    if token:
        return {
            "status": "success",
            "token": token
        }

    return JSONResponse(
        status_code=401,
        content={
            "status": "failed",
            "message": "Invalid username or password"
        }
    )


print("THIS IS MY NEW FASTAPI SERVER")

active_users = {}


# ==========================================
# SAVE MESSAGE
# ==========================================
def save(sender, receiver, msg):

    messages.insert_one({
        "sender": sender,
        "receiver": receiver,
        "message": msg,
        "time": datetime.datetime.now()
    })


# ==========================================
# WEBSOCKET CHAT
# ==========================================
@app.websocket("/ws/{token}")
async def chat(websocket: WebSocket, token: str):

    await websocket.accept()

    username = verify(token)

    if not username:
        await websocket.close()
        return

    active_users[username] = websocket

    try:

        while True:

            data = await websocket.receive_text()

            receiver, message = data.split("|", 1)

            save(username, receiver, message)

            formatted = f"{username}: {message}"

            if receiver in active_users:
                await active_users[receiver].send_text(formatted + " ✔✔")

            await websocket.send_text(formatted + " ✔")

    except:
        active_users.pop(username, None)