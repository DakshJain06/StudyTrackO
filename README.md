# StudyTrackO

A zero-build, installable Progressive Web App (PWA) for tracking study time, subjects, tasks, exams, and mock test scores — powered by vanilla HTML/CSS/JS, Firebase Authentication, Cloud Firestore, and Vercel.

## Features

- **Study Timers:** Dedicated **Pomodoro**, **Countdown Timer**, and **Stopwatch** views with subject tagging, session picker, post-session quick notes, and a live **Daily Goal** countdown widget.
- **Dashboard & Resizable Widgets:** At-a-glance stats (Today, This Week, Pomodoros, Streak) plus resizable widgets for Recent Activity (D/W/M), Tasks, Exams/Deadlines, and Recent Tests.
- **Academic Tracking:** Manage color-coded **Subjects**, due-dated **Tasks**, **Exam Countdowns**, and **Test Attempts** with subject-wise score breakdowns.
- **Analytics & History:** Weekly study bars, subject breakdown, monthly summary, interactive **Time by Subject** donut chart, and searchable/editable **Log / History**.
- **Night-Owl Reset Hour:** Configure the logical day cutoff between Midnight and 6:00 AM so late-night sessions count toward the right day and streak.
- **Real-Time Cloud Sync:** Google Sign-In via Firebase Auth with live Cloud Firestore syncing, transaction-safe session log merging, and cross-device active session continuity.
- **Customization & Portability:** Dark, Light, and System themes, preset or custom accent colors, and full **JSON backup export/import**.
- **Installable PWA:** Offline app-shell fallback via Service Worker (`sw.js`) and web app manifest (`manifest.json`).

## Screenshots

| Dashboard | Pomodoro |
| :---: | :---: |
| ![StudyTrackO Dashboard](StudyTrackO%20-%20Live/screenshots/dashboard.png) | ![StudyTrackO Pomodoro](StudyTrackO%20-%20Live/screenshots/pomodoro.png) |

| Report & Analytics | Exams & Tests |
| :---: | :---: |
| ![StudyTrackO Report](StudyTrackO%20-%20Live/screenshots/report.png) | ![StudyTrackO Exams and Tests](StudyTrackO%20-%20Live/screenshots/exams.png) |

*(Screenshots use placeholder demo data.)*

## Repository Structure

```text
.
├── firestore.rules                # Cloud Firestore security rules
├── .gitignore
├── .vercelignore
├── LICENSE
├── README.md
└── StudyTrackO - Live/            # Production web app (deployable directly to Vercel)
    ├── index.html                 # Public landing page & interactive preview
    ├── login.html                 # Google Sign-In portal (Firebase Auth Compat 13.5.1)
    ├── app.html                   # Main single-page study application (Firebase Modular 13.5.1)
    ├── style.css                  # Design tokens, themes, responsive & mobile styles
    ├── manifest.json              # PWA manifest
    ├── sw.js                      # Service worker (offline app-shell cache)
    ├── vercel.json                # Rewrites & security headers (CSP, HSTS, etc.)
    ├── logo_1024_centered.png     # App branding asset
    ├── icons/                     # PWA & Apple touch icons
    └── screenshots/               # Landing page & README screenshots
```

## Self-Hosting / Local Setup

No bundler or build step is required.

1. **Create a Firebase project:**
   - Enable **Authentication → Google Sign-In** and add your local/deployed domains under **Authorized domains**.
   - Create a **Cloud Firestore** database.
   - Deploy [firestore.rules](firestore.rules) so each user can only read and write their own documents (`users/{uid}/data/*`).
2. **Configure Firebase in the client:**
   - Replace the `firebaseConfig` object in `StudyTrackO - Live/login.html` and `StudyTrackO - Live/app.html` with your own Firebase web app config.
   - Update the `studytracko-59ae8.firebaseapp.com` references in `StudyTrackO - Live/vercel.json` CSP headers to match your Firebase `authDomain`.
   - *(Optional)* Restrict your Firebase web API key by HTTP referrer in Google Cloud Console and enable Firebase App Check.
3. **Run locally:**
   - Serve `StudyTrackO - Live/` with any static HTTP server (for example, `npx serve "StudyTrackO - Live"` or VS Code Live Server) so ES modules, Service Workers, and Firebase Auth work properly.
4. **Deploy to Vercel:**
   - Set the Vercel project **Root Directory** to `StudyTrackO - Live`.
   - `StudyTrackO - Live/vercel.json` automatically configures rewrites (`/` → `/login.html`, `/dashboard` → `/index.html`) and security headers.

## Privacy & Security

- Client-side Firebase configuration values are public identifiers by design; user data isolation is enforced server-side by [firestore.rules](firestore.rules) (`request.auth != null && request.auth.uid == userId`).
- All other Firestore paths are denied by default.
- Never commit `.env*` files, Firebase Admin SDK service account JSON keys, `.vercel/`, or exported user backup JSON/CSV files.

## Author

Made by **Daksh Jain** ([u/cyber-shadow06](https://reddit.com/user/cyber-shadow06))

## License

This project is licensed under the [MIT License](LICENSE).
