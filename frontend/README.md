# Uber_clone — Frontend (React + Vite)

**Project Overview**
- **Description:** Frontend for an Uber-like ride-hailing prototype. Built with React and Vite, it provides user-facing UI for riders and captains (drivers) to sign up, request/accept rides, and track ride state from request to completion.

**How It Works**
- **User flow:** A rider signs up or logs in, searches for a pickup/dropoff (via `LocationSearch`), chooses a vehicle, requests a ride, and waits through states such as `LookingForDriver`, `WaitingForDriver`, and `Riding` until the ride is finished.
- **Captain flow:** A captain signs up or logs in, sees incoming requests (components such as `RideAccept`, `ConfirmRidePanel`, and `CaptainRidePopUp`), accepts rides, and updates status until `FinishRide`.
- **Real-time feel:** The UI uses visual states and small animations (GSAP) to make transitions smoother and provide immediate feedback while awaiting backend updates.

**Notable Components & Pages**
- **Pages:** `Home`, `Start`, `UserLogin`, `UserSignUp`, `CaptainLogin`, `CaptainsignUp`, `CaptainHome`, `ConfirmRiding`.
- **Key components:** `LocationSearch.jsx`, `ConfirmRidePanel.jsx`, `CaptainRidePopUp.jsx`, `LookingForDriver.jsx`, `WaitingForDriver.jsx`, `RideAccept.jsx`, `Riding.jsx`, `FinishRide.jsx`, `VehiclePanel.jsx`, `OtpPanel.jsx`.
- **State & Context:** `UserContext.jsx` and `CaptainContext.jsx` manage authentication, profile, and ride-state across the app.

**Unique Points**
- **Dual-role UI:** Single codebase implements both rider and captain experiences with separate contexts and protected pages.
- **Component-driven ride states:** The ride lifecycle is implemented as distinct components/screens for clarity and easy extension.
- **GSAP animations & UX polish:** Uses `gsap` and `@gsap/react` for refined transitions.
- **Lightweight, modular structure:** Clear separation between pages, components, and contexts makes feature additions straightforward.

**Technologies & Tools (from `package.json`)**
- **Languages:** JavaScript (ES Modules), JSX, HTML, CSS
- **Runtime & Bundler:** `vite`
- **Framework / Libraries:** `react`, `react-dom`, `react-router-dom`
- **HTTP & Animations:** `axios`, `gsap`, `@gsap/react`
- **Icons:** `remixicon`
- **Dev tooling:** `eslint`, `@vitejs/plugin-react`, TypeScript typings for React (`@types/react`, `@types/react-dom`)

**How to Run (local development)**
1. Open a terminal and go to the frontend folder:

```powershell
cd frontend
npm install
npm run dev
```

2. Open the URL shown by Vite (usually `http://localhost:5173`) in your browser.

**Build for production**

```powershell
npm run build
npm run preview
```

**Configuration & Environment**
- The frontend expects the backend API base URL to be provided via environment variables or to be set directly in the API calls (check the code where `axios` is used). If your backend runs on `http://localhost:3000`, make sure requests target the correct route prefixes (the backend mounts user and captain routes at `/user` and `/captain`).

**Where to look in this repo**
- `src/pages` — route views and protected pages
- `src/components` — UI building blocks used across flows
- `src/Context` — `UserContext` and `CaptainContext` for auth and app state

**Next steps / tips**
- Add an `.env` for frontend API base URL to avoid hardcoding endpoints.
- Consider adding socket-based real-time updates (Socket.IO) for immediate ride/driver notifications.
