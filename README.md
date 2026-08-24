# 🎓 Student Skill & Placement Portal

A centralized digital campus placement and skill verification ecosystem designed to bridge the gap between engineering students, collegiate placement cells, and corporate recruiters. Students can showcase live technical projects, verify core competencies, track job applications across multi-round hiring funnels, and monitor profile placement readiness in real time.

---

## 📌 Table of Contents

- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Monorepo Architecture & Folder Structure](#-monorepo-architecture--folder-structure)
- [Local Setup Guide](#-local-setup-guide)
- [Environment Variables](#-environment-variables)
- [Running the Application](#-running-the-application)
- [RESTful API Overview](#-restful-api-overview)
- [Frontend Route Protection](#-frontend-route-protection)
- [Future Improvements & Roadmap](#-future-improvements--roadmap)
- [License](#-license)

---

## ✨ Features

### 👤 Student Authentication & Profile
- **Secure JWT Authentication**: Bcrypt password hashing and 24-hour JSON Web Token session management.
- **Role-Based Access Control**: Strict access boundaries differentiating students from administrative placement officers.
- **Academic & Social Profiling**: Manage CGPA, degree program, branch specialization, graduation year, GitHub, LinkedIn, and portfolio links.
- **Dynamic Profile Completion**: Algorithmic profile strength calculation offering actionable suggestions for placement readiness.

### 💡 Technical Skills & Project Portfolio
- **Skill Profiler**: Track technical skills across Frontend, Backend, Databases, and Core CS with proficiency percentages and mastery level tags.
- **Project Showcase**: Highlight live web applications, GitHub repositories, descriptions, and technology stack tags.

### 🏢 Placement Drives & Job Applications
- **Campus Job Board**: Filter active campus recruitment drives and internships by job type (Full-time, Internship), salary/CTC, and location.
- **Application Funnel Tracker**: Real-time status pipeline with stage classifications:
  - `Applied` ➔ `Shortlisted` ➔ `Interview` ➔ `Selected` ➔ `Rejected`
- **Duplicate Prevention**: Compound indexing preventing students from applying to the same placement drive multiple times.
- **Interactive Timeline**: Step-by-step audit trail visualising recruitment screening and interview rounds.

### 📊 Real-Time Analytics Dashboard
- Aggregated statistical KPIs (Total Skills, Active Applications, Shortlisted Counts, Scheduled Interviews, Final Selections).
- Instant overview of recent application updates and recommended placement drives.

---

## 🛠 Technology Stack

### Frontend
- **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Routing**: [React Router DOM v7](https://reactrouter.com/)
- **HTTP Client**: [Axios](https://axios-http.com/) (Interceptors for automatic `Bearer <token>` injection)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: Custom CSS Design System (Glassmorphic surfaces, dark obsidian theme, responsive grid layouts)
- **Linter**: [Oxlint](https://oxc.rs/)

### Backend
- **Runtime**: [Node.js](https://nodejs.org/) (ES Modules)
- **Framework**: [Express.js](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose 8+](https://mongoosejs.com/)
- **Security & Auth**: [JSON Web Token (jsonwebtoken)](https://github.com/auth0/node-jsonwebtoken) & [bcryptjs](https://github.com/dcodeIO/bcrypt.js)
- **CORS**: Express CORS middleware

### Monorepo Orchestration
- **Build Tool**: [Turborepo v2](https://turbo.build/)
- **Package Manager**: npm workspaces (`npm@11.17.0`)

---

## 📁 Monorepo Architecture & Folder Structure

```
student-skill-placement-portal/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection handler
│   ├── controllers/
│   │   ├── applicationController.js # Job application endpoints
│   │   ├── authController.js        # User login & registration
│   │   ├── dashboardController.js   # Student dashboard metrics & completion %
│   │   ├── jobController.js         # Campus placement drive CRUD
│   │   ├── profileController.js     # Student profile management
│   │   ├── projectController.js     # Technical portfolio projects CRUD
│   │   └── skillController.js       # Technical skills CRUD
│   ├── middleware/
│   │   └── authMiddleware.js        # JWT verification, protect, authorize & adminOnly
│   ├── models/
│   │   ├── Application.js           # Application schema with compound unique index
│   │   ├── Job.js                   # Job placement drive schema
│   │   ├── Profile.js               # Student academic & contact metadata schema
│   │   ├── Project.js               # Portfolio project schema
│   │   ├── Skill.js                 # Technical skill schema
│   │   └── User.js                  # User credentials & role schema
│   ├── routes/
│   │   ├── applicationRoutes.js     # /api/applications routes
│   │   ├── authRoutes.js            # /api/auth routes
│   │   ├── dashboardRoutes.js       # /api/dashboard routes
│   │   ├── jobRoutes.js             # /api/jobs routes
│   │   ├── profileRoutes.js         # /api/profile routes
│   │   ├── projectRoutes.js         # /api/projects routes
│   │   └── skillRoutes.js           # /api/skills routes
│   ├── .env.example                 # Template for backend environment variables
│   ├── .gitignore                   # Backend Git ignore rules
│   ├── package.json                 # Backend dependencies & scripts
│   └── server.js                    # Express app entrypoint & middleware mounting
│
├── frontend/
│   ├── public/                      # Static assets
│   ├── src/
│   │   ├── components/              # Reusable UI components (Navbar, Button, Card, Modal, Spinner)
│   │   ├── context/                 # AuthContext & state management
│   │   ├── pages/                   # Views (Dashboard, Profile, Skills, Projects, Jobs, Applications, Auth)
│   │   ├── services/                # Axios instance & modular API client (api.js)
│   │   ├── App.jsx                  # Main router configuration with route guards
│   │   ├── index.css                # Core design system & theme variables
│   │   └── main.jsx                 # React root mount
│   ├── .gitignore                   # Frontend Git ignore rules
│   ├── package.json                 # Frontend dependencies & scripts
│   └── vite.config.js               # Vite bundler configuration
│
├── .gitignore                       # Root Git ignore rules
├── package.json                     # Root monorepo workspace configuration
├── README.md                        # Project documentation
└── turbo.json                       # Turborepo task pipeline configuration
```

---

## ⚙️ Local Setup Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.x or higher)
- [npm](https://www.npmjs.com/) (v9.x or higher)
- [MongoDB](https://www.mongodb.com/) (Local instance or free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster)

### Installation Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/student-skill-placement-portal.git
   cd student-skill-placement-portal
   ```

2. **Install all monorepo dependencies from root:**
   ```bash
   npm install
   ```

---

## 🔐 Environment Variables

Create a `.env` file inside the `backend/` directory using the provided `.env.example` template:

```bash
cp backend/.env.example backend/.env
```

Configure the following variables in `backend/.env`:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Connection String (Local MongoDB or MongoDB Atlas URI)
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/placement_portal?retryWrites=true&w=majority

# JSON Web Token Secret
JWT_SECRET=your_super_secret_jwt_key_12345
```

> ⚠️ **Security Notice:** Never commit `.env` or paste live database credentials into source code. `.env` is explicitly ignored in `.gitignore`.

---

## 🚀 Running the Application

### Option 1: Concurrent Development with Turborepo (Recommended)

From the root directory, launch both the Node.js backend (`http://localhost:5000`) and the Vite frontend (`http://localhost:5173`) concurrently:

```bash
npm run dev
```

### Option 2: Running Backend & Frontend Individually

**Backend Server:**
```bash
cd backend
npm run dev
# Server running at http://localhost:5000
```

**Frontend Client:**
```bash
cd frontend
npm run dev
# App running at http://localhost:5173
```

### Building for Production
```bash
npm run build
```

---

## ☁️ Vercel Deployment Guide

You can deploy the **Backend** and **Frontend** as two separate, connected projects on [Vercel](https://vercel.com).

### 1. Deploy the Backend (Express Serverless)

1. Go to the [Vercel Dashboard](https://vercel.com/dashboard) and click **Add New** > **Project**.
2. Select your GitHub repository.
3. Configure the project settings:
   - **Project Name**: `student-portal-backend` (or your choice)
   - **Root Directory**: Click *Edit* and select **`backend`**
   - **Framework Preset**: `Other`
4. Expand the **Environment Variables** section and add:
   - `MONGO_URI`: Your MongoDB Atlas connection string (`mongodb+srv://...`)
   - `JWT_SECRET`: A secure random secret string for JWT signing
   - `NODE_ENV`: `production`
5. Click **Deploy**.
6. Once deployed, copy your backend URL (e.g., `https://student-portal-backend.vercel.app`).

### 2. Deploy the Frontend (Vite React SPA)

1. In the Vercel Dashboard, click **Add New** > **Project** and select the same repository.
2. Configure the project settings:
   - **Project Name**: `student-portal-frontend` (or your choice)
   - **Root Directory**: Click *Edit* and select **`frontend`**
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Expand the **Environment Variables** section and add:
   - `VITE_API_URL`: `https://student-portal-backend.vercel.app/api` *(replace with your deployed backend URL from step 1, appending `/api`)*
4. Click **Deploy**.

---

## 📡 RESTful API Overview

All protected routes require the `Authorization: Bearer <JWT>` header.

### Authentication (`/api/auth`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new student account |
| `POST` | `/api/auth/login` | Public | Authenticate user and receive JWT token |

### Student Profile (`/api/profile`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/profile` | Protected | Fetch current student's full academic profile |
| `PUT` | `/api/profile` | Protected | Update profile, bio, links, and contact info |

### Technical Skills (`/api/skills`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/skills` | Protected | Get all skills for authenticated student |
| `POST` | `/api/skills` | Protected | Add a new technical skill |
| `PUT` | `/api/skills/:id` | Protected | Update an existing skill |
| `DELETE` | `/api/skills/:id` | Protected | Delete a skill |

### Projects Portfolio (`/api/projects`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/projects` | Protected | Get all projects for authenticated student |
| `POST` | `/api/projects` | Protected | Create a new portfolio project |
| `PUT` | `/api/projects/:id` | Protected | Update an existing project |
| `DELETE` | `/api/projects/:id` | Protected | Delete a project |

### Placement Drives / Jobs (`/api/jobs`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/jobs` | Protected | Browse all active placement drives |
| `GET` | `/api/jobs/:id` | Protected | Get single job details |
| `POST` | `/api/jobs` | Admin Only | Create a new job opening |
| `PUT` | `/api/jobs/:id` | Admin Only | Update an existing job opening |
| `DELETE` | `/api/jobs/:id` | Admin Only | Remove a job opening |

### Job Applications (`/api/applications`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/applications` | Protected | Get student's submitted applications |
| `GET` | `/api/applications/:id` | Protected | Get specific application details & timeline |
| `POST` | `/api/applications` | Protected | Submit application for a job drive |

### Student Dashboard (`/api/dashboard`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/dashboard` | Protected | Returns profile completion %, skill & project counts, and application funnel stats |

---

## 🛡 Frontend Route Protection

The frontend implements complete client-side route guards:
- **`ProtectedRoute`**: Restricts access to `/dashboard`, `/profile`, `/skills`, `/projects`, and `/applications`. Unauthenticated visitors are automatically redirected to `/login`.
- **`PublicRoute`**: Prevents authenticated students from accessing `/login` or `/register`, redirecting them to `/dashboard`.
- **Safe Logout**: Removes `portal_token` and `portal_user` from `localStorage`, resets application state, and redirects to `/login`.

---

## 🔮 Future Improvements & Roadmap

- [ ] **Resume Parsing & PDF Generation**: Automatic parsing of uploaded resumes and PDF portfolio export.
- [ ] **Real-Time Notification System**: WebSockets or SSE for instant recruiter interview alerts and status changes.
- [ ] **Admin Placement Officer Portal**: Dedicated recruiter/TPO dashboard for shortlisting candidates and exporting batch CSVs.
- [ ] **AI-Powered Skill Match Score**: Comparing student skills against job drive requirements with percentage compatibility.
- [ ] **Mock Technical Assessments**: Integrated coding quizzes and aptitude mock tests.

---

## 📄 License

This project is open source and available under the [ISC License](LICENSE).
