## Launch

### Backend launch

```bash
cd ./backend
uv run fastapi dev
```

### Frontend launch

```bash
cd ./frontend
npm i
npm run dev
```

## Backend SQL migrations

```bash
cd ./backend
uv run alembic revision --autogenerate -m "initial"
uv run alembic upgrade head
```

## Lint

### Frontend

```bash
npm run lint
```

### Backend

```bash
uv run ruff check .
uv run ruff format .
```

## Environment variables

### Frontend

| Name                | Meaning    |
| ------------------- | ---------- |
| NEXT_PUBLIC_API_URL | Backend IP |

### Backend

| Name          | Meaning                                  |
| ------------- | ---------------------------------------- |
| DATABASE_URL  | Database url                             |
| SECRET_KEY    | Security key for JWT functions           |
| COOKIE_SECURE | false or true - using cookies with HTTPS |
