# GoldMatch — Full Stack Dating Web Application

GoldMatch is a modern, responsive full-stack **MERN** (MongoDB, Express.js, React.js, Node.js) dating web application built as a **college demonstration project**. It features a refined **Black & Gold (60-30-10)** design system (`#181818` Primary, `#C5A059` Secondary, `#F5F5F5` Accent) and demonstrates end-to-end profile discovery, mutual matching, REST-based messaging, and profile management using a predefined demo user.

> **Note:** This is a college demonstration project. Login, signup, and user authentication are **not** currently implemented; the app operates with a predefined demo user ID.

---

## Live Demo

- **Frontend (Vercel):** [https://gold-match.vercel.app/](https://gold-match.vercel.app/)

## GitHub Repository

- **Source Code:** [https://github.com/vedantsingh5636/GoldMatch](https://github.com/vedantsingh5636/GoldMatch)

---

## Project Features

- **Landing Page (`/`):** Hero section, three core feature cards, a three-step "How It Works" guide, call-to-action banner, and responsive navigation/footer.
- **Tech Stack Showcase (`/tech-stack`):** Categorized overview of the Frontend, Backend, Database, and Development tools used in GoldMatch, plus an explanation of why the MERN stack was chosen.
- **About Page (`/about`):** Project mission, platform highlights, and design overview.
- **Discover Profiles (`/discover`):**
  - Fetches discoverable profiles dynamically from MongoDB, excluding the current demo user and previously liked/passed profiles.
  - Supports filtering by **Gender Preference** and **Interests**.
  - **Like** and **Pass** actions persisted to MongoDB.
  - Automatic **Mutual Match** detection when two users like each other, displaying an instant celebration banner with a direct link to chat.
  - Loading and empty states.
- **Matches Page (`/matches`):** Displays mutual matches fetched from MongoDB with a **View Profile** modal (bio, gender, interests) and a **Message** button.
- **Responsive Messaging (`/messages` & `/chat/:matchId`):**
  - Displays matched users in a sidebar and opens individual conversation threads.
  - Distinct styling for outgoing (gold, right-aligned) and incoming (dark, left-aligned) message bubbles with timestamps.
  - Responsive mobile view with separate conversation list, active chat view, and a back button.
  - REST API-powered message persistence in MongoDB (non-real-time).
- **My Profile Management (`/profile`):**
  - Live profile preview card alongside an edit form for the predefined demo user.
  - Edit name, age, gender, interested-in preference, location, bio, interests (add/remove tags), and profile image (URL, local file upload, or preset avatars), saved directly to MongoDB.

---

## Screenshots

> *Replace the placeholders below with actual screenshots from the deployed application.*

| Home / Landing Page | Discover Profiles |
| :---: | :---: |
| ![Home Page Placeholder](https://via.placeholder.com/600x360/181818/C5A059?text=GoldMatch+Home+Page+Screenshot) | ![Discover Page Placeholder](https://via.placeholder.com/600x360/181818/C5A059?text=GoldMatch+Discover+Page+Screenshot) |

| Mutual Matches | Messages & Chat Interface |
| :---: | :---: |
| ![Matches Page Placeholder](https://via.placeholder.com/600x360/181818/C5A059?text=GoldMatch+Matches+Page+Screenshot) | ![Messages Page Placeholder](https://via.placeholder.com/600x360/181818/C5A059?text=GoldMatch+Messages+Page+Screenshot) |

---

## Technology Stack

### Frontend
- **React.js (v18)** — Component-based user interface
- **Vite** — Fast frontend development server and bundler
- **JavaScript (ES6+)** — Application logic
- **HTML5 & CSS3** — Semantic markup and custom responsive stylesheets (no Tailwind CSS)
- **React Router DOM (v6)** — Client-side routing
- **Axios** — HTTP client for REST API requests
- **Lucide React** — Modern icon library

### Backend
- **Node.js** — JavaScript runtime environment
- **Express.js** — REST API framework and middleware
- **CORS & dotenv** — Cross-origin support and environment configuration

### Database
- **MongoDB** — NoSQL document database (local or MongoDB Atlas)
- **Mongoose** — Schema modeling, validation, and indexing

### Additional Tools
- **Git & GitHub** — Version control and repository hosting
- **Postman** — REST API testing

---

## Project Folder Structure

```text
goldmatch/
├── .gitignore
├── README.md
├── backend/
│   ├── config/
│   │   ├── db.js                  # MongoDB connection setup
│   │   └── demoUser.js            # Demo user ID helper
│   ├── controllers/
│   │   ├── likeController.js      # Like, pass, and mutual match logic
│   │   ├── matchController.js     # Mutual matches retrieval
│   │   ├── messageController.js   # Conversation history & message sending
│   │   └── userController.js      # User CRUD & discovery filtering
│   ├── middleware/
│   │   └── errorHandler.js        # 404 & centralized error middleware
│   ├── models/
│   │   ├── Like.js                # Like/Pass schema with unique pair index
│   │   ├── Match.js               # Match schema with unique usersKey
│   │   ├── Message.js             # Message schema indexed by matchId & createdAt
│   │   └── User.js                # User profile schema
│   ├── routes/
│   │   ├── likeRoutes.js
│   │   ├── matchRoutes.js
│   │   ├── messageRoutes.js
│   │   └── userRoutes.js
│   ├── seed/
│   │   └── seedData.js            # Idempotent demo data seed script
│   ├── .env.example
│   ├── package.json
│   └── server.js                  # Express application entry point
└── frontend/
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   │   ├── Footer.css
    │   │   ├── Footer.jsx
    │   │   ├── Navbar.css
    │   │   └── Navbar.jsx
    │   ├── context/
    │   │   └── DemoUserContext.jsx
    │   ├── pages/
    │   │   ├── About.css / About.jsx
    │   │   ├── Discover.css / Discover.jsx
    │   │   ├── Home.css / Home.jsx
    │   │   ├── Matches.css / Matches.jsx
    │   │   ├── Messages.css / Messages.jsx
    │   │   ├── Profile.css / Profile.jsx
    │   │   └── TechStack.css / TechStack.jsx
    │   ├── services/
    │   │   └── api.js             # Axios instance & API helpers
    │   ├── styles/
    │   │   └── global.css         # 60-30-10 design system variables & shared styles
    │   ├── App.jsx
    │   └── main.jsx
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── vercel.json                # SPA rewrite rules for Vercel
    └── vite.config.js
```

---

## Application Architecture

GoldMatch follows a decoupled client-server architecture:

```text
+---------------------------+        REST API (JSON / Axios)        +---------------------------+
|     React + Vite SPA      |  ---------------------------------->  |   Node.js + Express API   |
|   (Hosted on Vercel)      |     x-demo-user-id request header     |    (Hosted on Railway)    |
+---------------------------+  <----------------------------------  +---------------------------+
                                                                                  |
                                                                          Mongoose ODM
                                                                                  |
                                                                                  v
                                                                    +---------------------------+
                                                                    |   MongoDB / Atlas Cloud   |
                                                                    | Users, Likes, Matches,    |
                                                                    |        Messages           |
                                                                    +---------------------------+
```

- **Frontend (`frontend/src/services/api.js`)** sends REST requests to the backend with the `x-demo-user-id` header to identify the active demo profile.
- **Backend (`backend/server.js`)** routes requests through Express controllers, validates data with Mongoose, and returns structured JSON responses with centralized error handling.
- **SPA Routing (`frontend/vercel.json`)** rewrites all client-side routes to `/index.html` so direct URLs and page refreshes work on Vercel.

---

## Database Models

### 1. `User` (`backend/models/User.js`)
| Field | Type | Details |
| :--- | :--- | :--- |
| `name` | `String` | Required, trimmed, 2–60 chars |
| `age` | `Number` | Required, min 18, max 120 |
| `gender` | `String` | Required, enum: `Male`, `Female`, `Non-binary`, `Other` |
| `interestedIn` | `String` | Enum: `Male`, `Female`, `Everyone` (default: `Everyone`) |
| `profileImage` | `String` | Image URL or data URI (default placeholder provided) |
| `bio` | `String` | Trimmed, max 500 chars |
| `location` | `String` | Required, trimmed, max 100 chars |
| `interests` | `[String]` | Array of interest tags |
| `createdAt` | `Date` | Default: `Date.now` |

### 2. `Like` (`backend/models/Like.js`)
| Field | Type | Details |
| :--- | :--- | :--- |
| `fromUser` | `ObjectId` | Ref `User`, required |
| `toUser` | `ObjectId` | Ref `User`, required |
| `status` | `String` | Required, enum: `like`, `pass` |
| `createdAt` | `Date` | Default: `Date.now` |

*Index:* Unique compound index on `{ fromUser: 1, toUser: 1 }` to prevent duplicate interactions.

### 3. `Match` (`backend/models/Match.js`)
| Field | Type | Details |
| :--- | :--- | :--- |
| `users` | `[ObjectId]` | Ref `User`, validated to contain exactly 2 users |
| `usersKey` | `String` | Required, unique sorted pair key (`idA_idB`) to prevent duplicate matches |
| `createdAt` | `Date` | Default: `Date.now` |

### 4. `Message` (`backend/models/Message.js`)
| Field | Type | Details |
| :--- | :--- | :--- |
| `matchId` | `ObjectId` | Ref `Match`, required |
| `sender` | `ObjectId` | Ref `User`, required |
| `receiver` | `ObjectId` | Ref `User`, required |
| `text` | `String` | Required, trimmed, 1–2000 chars |
| `createdAt` | `Date` | Default: `Date.now` |

*Index:* `{ matchId: 1, createdAt: 1 }` for chronological message retrieval.

---

## API Endpoints

Base URL: `/api`

### Health Check
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Returns `{ status: 'ok', app: 'GoldMatch API' }` |

### Users (`/api/users`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/users` | Fetch all user profiles |
| `GET` | `/api/users/discover` | Fetch discoverable profiles (supports `?gender=` and `?interest=` query params) |
| `GET` | `/api/users/:id` | Fetch a single user profile by ID |
| `POST` | `/api/users` | Create a new user profile |
| `PUT` | `/api/users/:id` | Update an existing user profile |

### Likes & Passes (`/api/likes`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/likes` | Fetch likes/passes sent by the current demo user |
| `POST` | `/api/likes/:userId` | Like a profile and automatically create a `Match` if mutual |
| `POST` | `/api/likes/:userId/pass` | Pass on a profile so it is excluded from discovery |

### Matches (`/api/matches`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/matches` | Fetch all mutual matches for the current demo user with latest message preview |

### Messages (`/api/messages`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/messages/:matchId` | Fetch conversation messages for a mutual match |
| `POST` | `/api/messages/:matchId` | Send and store a new message in a mutual match conversation |

---

## Installation and Local Setup

### Prerequisites
- **Node.js** (v18+ recommended) and **npm**
- **MongoDB** (local MongoDB Community Server or a free MongoDB Atlas cluster)

### 1. Clone the Repository
```bash
git clone https://github.com/vedantsingh5636/GoldMatch.git
cd GoldMatch
```

### 2. Configure Backend
```bash
cd backend
npm install
cp .env.example .env
```
Update `backend/.env` with your local or Atlas MongoDB URI, then seed the demo data (1 demo user, 9 sample profiles, sample likes, 2 mutual matches, and sample messages):
```bash
npm run seed
npm run dev
```
The backend server will start on `http://localhost:5000`.

### 3. Configure Frontend
Open a second terminal:
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## Environment Variables

Use the `.env.example` templates in `backend/` and `frontend/`. Never commit real `.env` files or database credentials.

### Backend (`backend/.env.example`)
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/goldmatch
DEMO_USER_ID=674000000000000000000001
```

### Frontend (`frontend/.env.example`)
```env
VITE_API_URL=http://localhost:5000/api
VITE_DEMO_USER_ID=674000000000000000000001
```

---

## Deployment Details

- **Frontend (Vercel):**
  - Root directory: `frontend`
  - Build command: `npm run build` (`dist` output directory)
  - Environment variables: `VITE_API_URL` (pointing to your deployed Railway backend `/api` URL) and `VITE_DEMO_USER_ID`
  - Includes `frontend/vercel.json` to rewrite all routes to `/index.html` and prevent 404 errors on page refresh.
- **Backend (Railway):**
  - Root directory: `backend`
  - Start command: `npm start` (`node server.js`)
  - Environment variables: `PORT`, `MONGO_URI`, and `DEMO_USER_ID`
- **Database (MongoDB Atlas):**
  - Cloud-hosted MongoDB cluster connected via `MONGO_URI` in Railway.

---

## Future Improvements

- Add full user authentication (Signup, Login, JWT sessions, and password hashing)
- Real-time messaging and typing indicators using Socket.io
- Profile image cloud storage integration (e.g., Cloudinary)
- Online/last-seen presence tracking and read receipts
- Undo last pass and advanced distance/age-range filters

---

## Project Disclaimer

GoldMatch is an educational **college demonstration project** created to showcase full-stack MERN development, REST API design, MongoDB data modeling, and responsive UI/UX design. **User authentication (login/signup) is intentionally not implemented in this version**, and the application uses a predefined demo user profile stored in MongoDB. It is not intended for production use as a public dating service.
