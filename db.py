from pymongo import MongoClient
from datetime import datetime

client = MongoClient(
    "mongodb+srv://klsomi28_db_user:cEVW4SmZEr1QtpBf@cluster0.xsnj2pn.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
)

db = client["chatup_ai"]

users = db["users"]
messages = db["messages"]
activity = db["activity"]
connections = db["connections"]


# ---------------- LOG ACTIVITY ----------------
def log_activity(username, action):

    activity.insert_one({
        "username": username,
        "action": action,
        "timestamp": datetime.utcnow()
    })


# ---------------- SAVE MESSAGE ----------------
def save_message(sender, receiver, message, msg_type):

    messages.insert_one({
        "sender": sender,
        "receiver": receiver,
        "message": message,
        "type": msg_type,
        "timestamp": datetime.utcnow()
    })