# ---------------- USER SCHEMA ----------------

class UserSchema:

    required_fields = [
        "username",
        "password",
        "connections",
        "created_at"
    ]


# ---------------- MESSAGE SCHEMA ----------------

class MessageSchema:

    required_fields = [
        "sender",
        "receiver",
        "message",
        "type",
        "timestamp"
    ]


# ---------------- ACTIVITY SCHEMA ----------------

class ActivitySchema:

    required_fields = [
        "username",
        "action",
        "timestamp"
    ]