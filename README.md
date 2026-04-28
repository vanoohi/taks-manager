# Task Manager API

REST API for task management with JWT authentication and role-based access control.

## Stack
- Node.js + Express
- MongoDB + Mongoose
- JWT + bcrypt
- Joi validation

## Installation

```bash
npm install
```

Create `.env` file:
```
PORT=5050
JWT_SECRET1=your_secret
JWT_SECRET2=your_refresh_secret
```

```bash
npm run dev
```

## Endpoints

### Auth
| Method | URL | Description |
|--------|-----|-------------|
| POST | /auth/register | Register new user |
| POST | /auth/login | Login and get tokens |
| POST | /auth/refresh | Refresh access token |

### Tasks (requires Authorization header)
| Method | URL | Description |
|--------|-----|-------------|
| GET | /task | Get your tasks |
| POST | /task | Create task |
| PUT | /task/:id | Update task |
| DELETE | /task/:id | Delete task |
| GET | /task/all | Get all tasks (admin only) |

## Authorization

Add header to protected requests:
```
Authorization: Bearer <access_token>
```