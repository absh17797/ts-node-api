# 🧩 Node.js TypeScript CRUD API (In-Memory)

An Basic API App built with **Node.js**, **TypeScript**, **Express**, and **Winston logger**, with complete **CRUD operations**, structured error handling, and an **in-memory mock database** for easy testing and development without a real DB setup.

---

## 🚀 Features

- ⚙️ Built with TypeScript & Express
- 🔐 Centralized error handling (`errorMiddleware.ts`)
- 🧪 In-memory mock database (easily switchable to PostgreSQL)
- 🧾 Clean project structure (controllers, services, models, routes)
- 📊 Winston-based logging with separate logs for:
  - General errors
  - Unhandled exceptions
  - Promise rejections
- 🌐 RESTful API with full CRUD for `User`

---

## 📦 Tech Stack

- Node.js
- TypeScript
- Express
- Winston (Logging)
- Dotenv
- (Optional DB) PostgreSQL or In-memory JSON (you can switch later by uncommenting the code)

---

## 📁 Project Structure

```
src/
│
├── config/            # DB connection (optional)
├── controllers/       # Route handlers (request/response)
├── middleware/        # Error handler
├── models/            # Data types/interfaces
├── routes/            # Express route definitions
├── services/          # Business logic (mock or DB)
├── utils/             # Logger (Winston)
└── app.ts             # App setup
```

---

## 📄 API Endpoints

| Method | Endpoint         | Description          |
|--------|------------------|----------------------|
| GET    | `/users`         | Get all users        |
| GET    | `/users/:id`     | Get user by ID       |
| POST   | `/users`         | Create a new user    |
| PUT    | `/users/:id`     | Update user by ID    |
| DELETE | `/users/:id`     | Delete user by ID    |

---

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/your-repo.git
cd your-repo
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the server

```bash
npm run dev
```

The server will start at `http://localhost:5000`.

---

## 🐛 Simulating Errors

- **404 (User not found):**
  - Try accessing a user with an unknown ID
- **Unhandled Exception (crash test):**
  - Add a route like `/crash` in `app.ts`:
    ```ts
    app.get('/crash', () => {
      throw new Error('Simulated crash');
    });
    ```

---

## 📚 Scripts

| Command         | Description                 |
|----------------|-----------------------------|
| `npm run dev`  | Start dev server with nodemon |
| `npm run build`| Compile TypeScript to JS     |
| `npm start`    | Start compiled JS            |

---

## 🧾 Logging Output

> Logs are written to the `logs/` directory

| Log File              | Contains                        |
|-----------------------|----------------------------------|
| `combined.log`        | All logs                        |
| `error.log`           | Only `error` level logs         |
| `exceptions.log`      | Uncaught exceptions             |
| `rejections.log`      | Unhandled promise rejections    |

---

## 🌱 Future Improvements

- ✅ Connect to real PostgreSQL/SQLite database
- ✅ Add validation with `Joi` or `Zod`
- ✅ Add unit/integration tests (e.g., with `Jest`)
- ✅ Implement auth (JWT, session)

---

## 👤 Author

**Your Name**  
📧 your.email@example.com  
🐙 [github.com/your-username](https://github.com/your-username)

---

## 📝 License

MIT License. See [LICENSE](./LICENSE) for details.
