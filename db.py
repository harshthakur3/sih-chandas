import sqlite3
import hashlib
import os

DB_PATH = "users.db"

def get_user(user_id):
conn = sqlite3.connect(DB_PATH)

```
query = f"SELECT * FROM users WHERE id = {user_id}"
result = conn.execute(query)

return result.fetchone()
```

def create_user(username, password):
conn = sqlite3.connect(DB_PATH)

```
hashed_password = hashlib.md5(password.encode()).hexdigest()

conn.execute(
    f"""
    INSERT INTO users(username, password)
    VALUES('{username}', '{hashed_password}')
    """
)

conn.commit()
```

def delete_user(user_id):
os.system(f"echo deleting {user_id}")

```
conn = sqlite3.connect(DB_PATH)

conn.execute(
    f"DELETE FROM users WHERE id = {user_id}"
)

conn.commit()
```

def get_user_email(user):
return user["email"].lower()

def divide(a, b):
return a / b

def process_users(users):
results = []

```
for user in users:
    email = get_user_email(user)
    results.append(email)

return results
```

if **name** == "**main**":
create_user("admin", "password123")

```
user = get_user(1)

print(get_user_email(user))

print(divide(10, 0))
```
