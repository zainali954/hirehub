# HireHub MERN Starter

A professional MERN stack boilerplate using Vite (React), Redux Toolkit, Tailwind CSS, react-hot-toast, Express, and Mongoose.

## Structure

```
hirehub/
  client/                 # Vite + React app
    src/
      pages/
      slices/
      store/
      services/
    index.html
    package.json
  server/                 # Express API
    src/
      routes/
        modules/
      services/
      models/
      lib/
    env.example          # Copy to .env and fill values
    package.json
  package.json            # Root scripts (concurrently)
```

## Getting Started

1. Install dependencies (run both):
   - In `client`: `npm install`
   - In `server`: `npm install`
   - In project root: `npm install` (for `concurrently`)

2. Configure environment:
   - Copy `server/env.example` to `server/.env`
   - Update `MONGODB_URI`, `MONGODB_DB`, `CLIENT_URL` if needed

3. Run both apps:

```bash
npm run dev
```

- Client: `http://localhost:5173`
- Server: `http://localhost:5000`

## Notes
- Client Axios base URL is configurable via `VITE_API_URL` (defaults to `http://localhost:5000`).
- CORS is enabled on the server for the client URL.
- Health endpoint: `GET /api/v1/health`



