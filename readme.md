## Launch

### Backend launch

```bash
cd ./backend
uv run fastapi dev ./src/backend/main.py
```

### Frontend launch

```bash
cd ./frontend
npm i
npm run dev
```

### SQL migrations

```bash
cd ./backend
uv run alembic revision --autogenerate -m "initial"
uv run alembic upgrade head
```

## Environment variables

### Frontend

| Name                | Meaning    |
| ------------------- | ---------- |
| NEXT_PUBLIC_API_URL | Backend IP |

### Backend

| Name         | Meaning                        |
| ------------ | ------------------------------ |
| DATABASE_URL | Database url                   |
| SECRET_KEY   | Security key for JWT functions |
