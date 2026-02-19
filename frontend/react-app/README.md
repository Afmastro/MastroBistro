# MastroBistro — Frontend (React + Vite + TypeScript)

Quick start

1. From the `frontend/react-app` folder:

```bash
npm install
npm run dev
```

2. Build for production:

```bash
npm run build
npm run preview
```

Configuration

- Rename `.env.example` to `.env` and set `VITE_API_URL` to your backend base URL.

Backend CORS

The backend must allow requests from your frontend origin. If you run the backend locally on port `8000`, the frontend dev server runs on `5173` and CORS must be enabled. The repository includes enabling CORS in backend files.

Deployment

- Build produces `dist/` which you can serve with any static host (Netlify, Vercel, Surge) or via a static server.
