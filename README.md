# Docker Compose Fullstack App

Simple fullstack example: Express backend + MongoDB + static frontend. Backend exposes a /clients REST API.

## Requirements

- Docker & Docker Compose installed (Mac / Linux / Windows)
- Ports 80 and 3000 available

## Quick start

From the repository root:

```sh
cd docker-compose-fullstack-app
docker-compose up --build
```

- Backend API: http://localhost:3000/clients
- Frontend: http://localhost/ (served by Nginx on port 80)

## API (examples)

List clients:
```sh
curl http://localhost:3000/clients
```

Create client:
```sh
curl -X POST http://localhost:3000/clients \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice"}'
```

Get / update / delete:
```sh
curl http://localhost:3000/clients/<id>
curl -X PUT http://localhost:3000/clients/<id> -H "Content-Type: application/json" -d '{"name":"Bob"}'
curl -X DELETE http://localhost:3000/clients/<id>
```

## Troubleshooting

- View backend logs:
```sh
docker-compose logs backend
```

- Run only backend (shows startup errors):
```sh
docker-compose up backend
```

- If Mongo connection fails with legacy driver errors, ensure the backend uses a modern Mongoose (v6+) or adjust the Mongo image. The repo includes a modernized backend implementation.

## Stop and cleanup

```sh
docker-compose down
```

## Contributing / Notes

Adjust model/routes in `backend/app.js` if frontend expects different fields. Open an issue or PR with changes.

License: MIT