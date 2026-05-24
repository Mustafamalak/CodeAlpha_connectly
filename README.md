# CodeAlpha Connectly

A full-stack mini social media platform designed for creators, developers, and innovators. It features a premium, responsive glassmorphic user interface styled like a LinkedIn + Instagram hybrid, backed by a production-style JWT-secured REST API.

---

## Tech Stack

- **Frontend**: React (v19), JavaScript (ES6+), CSS, React Router (v7), Axios (for API requests), Lucide React (for premium iconography).
- **Backend**: Node.js, Express.js (REST API design).
- **Database**: MongoDB with Mongoose ODM.
- **Authentication**: JWT-based session tokens with Secure Storage and bcryptjs password hashing.

---

## Key Features

- **JWT-Based Authentication**: Secure sign-up, sign-in, and auto-authorization storage in local storage with automatic Axios header interceptors.
- **Dynamic Timeline Feed**: Share text posts, attach images, toggle likes, and post comments inline on a responsive, feed panel.
- **Member Search & Discovery**: Search platform members by name, biography, or location keyword filters.
- **Follow & Unfollow Toggles**: Follow other users instantly to build your timeline. Counters and profiles update atomically on both ends.
- **Network Connections Dashboard**: Split dashboard panels to monitor followers vs following lists.
- **Interactive Profiles**: Edit profile details (name length, bio length constraints, avatar URLs) and display personal metrics (followers, following, posts counters).

---

## Folder Structure

```text
CodeAlpha_connectly/
├── client/                     # Frontend Application
│   ├── public/                 # Static assets
│   ├── src/
│   │   ├── api/                # Axios configuration & interceptors
│   │   ├── components/         # Shared components (Navbar, UserCard, PostCard, Loader, etc.)
│   │   ├── context/            # AuthContext session provider
│   │   ├── pages/              # Shell pages (Home, Feed, Profile, ExploreUsers, MyNetwork)
│   │   ├── App.jsx             # Main Router definitions
│   │   ├── index.css           # Custom glassmorphic CSS theme
│   │   └── main.jsx            # React root mount configuration
│   ├── package.json
│   └── vite.config.js
│
├── server/                     # Backend API Server
│   ├── config/                 # Database configuration
│   ├── controllers/            # Feature controllers (auth, users, posts)
│   ├── middleware/             # Authorization middleware
│   ├── models/                 # Mongoose models (User, Post)
│   ├── routes/                 # Express route mappings
│   ├── seed/                   # Database seed script
│   ├── index.js                # Core Express application entrypoint
│   ├── .env                    # Environment variables configuration
│   └── package.json
└── README.md
```

---

## Environment Variables (`server/.env`)

Configure the following variables inside `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/connectly?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key
```

---

## Backend API Summary

### 1. Authentication
- `POST /api/auth/register` - Register a new member.
- `POST /api/auth/login` - Verify credentials and return a token.
- `GET /api/auth/profile` - Retrieve the active profile (Private).

### 2. User Profiles
- `GET /api/users` - Fetch other network members (Private).
- `GET /api/users/:id` - Fetch user details with connection counts (Private).
- `PUT /api/users/profile` - Update profile bio, avatar, name, location (Private).
- `PUT /api/users/:id/follow` - Toggle follow/unfollow relations (Private).
- `GET /api/users/:id/network` - Return followers and following details (Private).

### 3. Timeline Posts
- `POST /api/posts` - Publish a timeline post with text and optional image (Private).
- `GET /api/posts` - Fetch the global feed, sorted latest first (Private).
- `GET /api/posts/my-posts` - Fetch posts authored by the logged-in user (Private).
- `GET /api/posts/user/:id` - Fetch posts authored by a specific user (Private).
- `PUT /api/posts/:id/like` - Toggle like on a post (Private).
- `POST /api/posts/:id/comment` - Add an inline comment to a post (Private).
- `DELETE /api/posts/:id` - Delete an authored post (Private).

---

## How to Run Locally

### 1. Prerequisite
Ensure [Node.js](https://nodejs.org) is installed on your machine.

### 2. Seed the Database
Initialize the database with 8 demo users and 25 posts:
```bash
cd server
npm install
npm run seed
```

### 3. Launch Backend Server
Start the Express server on port `5000`:
```bash
cd server
npm run dev
```

### 4. Launch Frontend Server
Start the Vite development server in another terminal window:
```bash
cd client
npm install
npm run dev
```
Open `http://localhost:5173` to view the application in your browser.

---

## Demo Credentials

The database seeding script pre-configures the following accounts for immediate evaluation:

| Account Type | Email | Password |
| :--- | :--- | :--- |
| **Admin Account** | `alex@connectly.com` | `123456` |
| **User Account** | `jessica@connectly.com` | `123456` |

---

## Screens Included

1. **Home landing page**: A landing page introducing Connectly's features and credentials for testing.
2. **Login**: Login form with standard validations and error boxes.
3. **Join Now (Signup)**: Signup form with client-side requirements (minimum length bounds for names/passwords).
4. **Feed**: Timeline displaying a post creator block (text editor and image links) and community updates.
5. **Explore Users**: Discover and follow tech profiles, searchable by name, bio, or location.
6. **Network Connection Center**: Review list counts of followers and following.
7. **Profile Page**: Display banners, location badges, posts, and details, featuring an inline editing pane.

---

## Future Improvements

- Add support for real-time post likes and notifications via WebSockets (Socket.io).
- Implement media file uploads (Cloudinary integration) instead of URL linking.
- Support deep search for posts, hashtags, and comments.
- Integrate direct messaging (DM) between following members.