# SubSentinel AI - Project Context & Instructions

## Project Overview
SubSentinel AI is a specialized personal financial-defense assistant designed to track, manage, and cancel subscriptions and free trials. It leverages AI (Google Gemini via Vertex AI) to scan emails and payment records for recurring charges and trial-related activity.

### Core Technologies
- **Frontend:** React (TypeScript), Vite, Tailwind CSS, Recharts (Charts), Lucide React (Icons).
- **Backend:** Node.js (Express), `google-auth-library` (Google Cloud authentication).
- **AI Integration:** Google Cloud Vertex AI (Gemini) for text extraction and analysis.
- **State Management:** React Hooks (useState/useEffect) with mock data for the current MVP prototype.

### Architecture
The project is structured as a monorepo with two main directories:
- `frontend/`: React application handling the UI/UX.
- `backend/`: Express server acting as a secure proxy for Vertex AI API calls, handling Google Cloud authentication.

## Building and Running

### Prerequisites
- [Google Cloud SDK](https://cloud.google.com/sdk/docs/install) installed.
- Initialize gcloud: `gcloud init`
- Authenticate for Application Default Credentials (ADC): `gcloud auth application-default login`
- Node.js and npm installed.

### Setup & Development
1. **Install Dependencies:**
   ```bash
   npm install
   ```
2. **Environment Variables:**
   Ensure `backend/.env.local` contains the following (automatically generated during project download):
   - `GOOGLE_CLOUD_PROJECT`: Your GCP Project ID.
   - `GOOGLE_CLOUD_LOCATION`: Your GCP Region (e.g., `us-central1`).
   - `API_BACKEND_PORT`: `5000` (default).
   - `PROXY_HEADER`: Used for security between frontend and backend.

3. **Run the Application:**
   ```bash
   npm run dev
   ```
   This command uses `concurrently` to start both the frontend (Vite) and the backend (Node.js).

## Development Conventions

### Coding Style & Standards
- **Component-Based UI:** Keep components modular and reusable in `frontend/components/`.
- **TypeScript:** Use strict typing for all data models (defined in `frontend/types.ts`).
- **Styling:** Use Tailwind CSS for all styling. Follow the "Premium Fintech" aesthetic (Dark mode, glassmorphism, soft cards).
- **Mock Data First:** Current development relies on `frontend/mockData.ts`. When adding new features, update mock data to reflect realistic subscription scenarios.

### Architectural Mandates (from Blueprint)
1. **Human-in-the-Loop:** AI-detected subscriptions must go to the **Review Queue** (`ReviewQueue.tsx`) first. No automatic adding or canceling.
2. **Privacy First:** Emphasize read-only access and secure data handling in UI copy.
3. **Urgency Indicators:** Use visual cues (Red/Yellow/Green) for trial expiration and renewal dates.

### Key Files
- `frontend/App.tsx`: Main entry point and view controller.
- `frontend/types.ts`: Source of truth for data structures (`Subscription`, `FreeTrial`, `AIDetectedItem`).
- `backend/server.js`: Proxy logic and Google Cloud API route mapping.
- `sub_sentinel_ai_blueprint.md`: Master design document and product roadmap.

## Project Structure
```
subsentinelGemini/
├── backend/            # Express proxy server
│   ├── server.js       # API proxy logic
│   └── .env.local      # GCP configuration
└── frontend/           # React/Vite application
    ├── components/     # UI components (Dashboard, ReviewQueue, etc.)
    ├── App.tsx         # Main layout and state
    ├── mockData.ts     # Initial prototype data
    └── types.ts        # TypeScript interfaces
```
