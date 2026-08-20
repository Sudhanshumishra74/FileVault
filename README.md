# FileVault

FileVault is a secure file storage workspace with cookie-based authentication, folders, file uploads, previews, downloads, sharing, and a responsive dark SaaS interface.

## Features

- Email/password registration and login
- Google OAuth login
- HTTP-only cookie authentication
- Dashboard with storage and file statistics
- Folder creation, rename, delete, and listing
- File upload with drag and drop and progress feedback
- File preview for images, PDFs, text, audio, and video
- File download, rename, delete, and email sharing
- Responsive desktop, tablet, and mobile layout
- Loading, empty, error, toast, and confirmation states

## Project Structure

```text
FileVault/
├── backend/   Express + TypeScript + Drizzle/PostgreSQL API
└── frontend/  React + Vite + TypeScript application
```

## Requirements

- Node.js 20+
- pnpm 11+
- PostgreSQL
- Google OAuth credentials for Google login

## Backend Setup

```powershell
cd backend
pnpm install
pnpm run db:migrate
pnpm run dev
```

The backend runs on `http://localhost:3000`.

Create `backend/.env` with values similar to:

```env
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/filevault
JWT_ACCESS_SECRET=replace-with-a-long-random-secret
JWT_REFRESH_SECRET=replace-with-another-long-random-secret
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:3000/api/v1/auth/google/callback
```

Uploaded files are stored locally in `backend/uploads/`.

## Frontend Setup

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in the browser. Use `localhost` consistently for local authentication and Google OAuth.

## Google OAuth

Add these values to the Google Cloud OAuth client:

Authorized JavaScript origin:

```text
http://localhost:5173
```

Authorized redirect URI:

```text
http://localhost:3000/api/v1/auth/google/callback
```

## Scripts

### Backend

```powershell
pnpm run dev
pnpm run build
pnpm run start
pnpm run db:generate
pnpm run db:migrate
```

### Frontend

```powershell
npm run dev
npm run build
npm run lint
```

## API Overview

Base URL: `http://localhost:3000/api/v1`

### Authentication

```text
POST /auth/register
POST /auth/login
POST /auth/logout
GET  /auth/me
GET  /auth/google
```

### Folders

```text
POST   /folders
GET    /folders
GET    /folders/:id
PATCH  /folders/:id
DELETE /folders/:id
```

### Files

```text
POST   /files/upload
GET    /files
GET    /files/:id
GET    /files/download/:id
PATCH  /files/update/:id
DELETE /files/delete/:id
POST   /files/:id/share
```

## Authentication Notes

Authentication uses HTTP-only cookies. Tokens are not stored in localStorage. Axios requests use `withCredentials: true`.

## Sharing Note

The current sharing API supports sharing a file with an existing user by email. A shared-with-me listing endpoint and public anyone-with-the-link sharing are not currently exposed by the backend.

## Validation

Run both builds before publishing changes:

```powershell
cd backend
pnpm run build

cd ../frontend
npm run build
```
