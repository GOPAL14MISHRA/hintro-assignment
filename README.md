# Hintro Frontend Assignment

A responsive frontend dashboard built for the Hintro Frontend Internship Assignment using React, Vite, Tailwind CSS, and mock APIs.

---

## Live Demo

(Optional)

Add your deployed link here:

```bash
https://hintro-assignment-nine.vercel.app/
```

---

## GitHub Repository

(Optional)

```bash
https://github.com/GOPAL14MISHRA/hintro-dashboard
```

---

# Tech Stack

* React.js
* Vite
* Tailwind CSS
* Axios
* React Router DOM
* React Icons
* LocalStorage

---

# Features Implemented

## Dashboard

* Responsive dashboard UI
* API integrated statistics cards
* Recent calls listing
* Empty state handling
* Active user state handling

---

## Responsive Design

* Mobile responsive sidebar
* Responsive cards & typography
* Mobile optimized layouts
* Smooth transitions and hover states

---

## API Integration

Integrated all provided mock APIs:

* Profile API
* Dashboard API
* Call Statistics API
* Call Sessions API

Base URL:

```bash
https://mock-backend-hintro.vercel.app
```

---

# User States

Two users are supported as mentioned in assignment requirements:

## `u1`

* Empty/new user state
* No recent calls
* Empty statistics

## `u2`

* Active user
* Randomized dashboard data
* Populated recent calls

---

# Additional Features

## Sidebar Navigation

* Dashboard
* Call Insights
* Knowledge Base
* Prompts
* Boxy Controls
* Feedback History

---

## Feedback System

* Submit feedback modal
* Feedback stored in localStorage
* Feedback history page
* Empty feedback state handling

---

## Logout Modal

* Logout confirmation popup
* Smooth overlay and transitions

---

# Folder Structure

```bash
src/
│
├── api/
├── components/
├── context/
├── pages/
├── utils/
├── App.jsx
├── main.jsx
└── index.css
```

---

# Setup Instructions

## 1. Clone Repository

```bash
git clone <your-repo-link>
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Run Development Server

```bash
npm run dev
```

---

# Build for Production

```bash
npm run build
```

---

# Design Decisions

* Used reusable React components for cleaner architecture
* Used Tailwind utility classes for consistent styling
* Added responsive behavior for mobile and desktop
* Avoided hardcoded API data
* Implemented localStorage for feedback persistence

---

# Assumptions

* Sidebar pages like Call Insights, Prompts, and Boxy Controls are placeholder informational pages since backend functionality was not provided.
* Feedback persistence is handled locally using browser localStorage as required in the assignment.

---

# Challenges Faced

* Handling responsive sidebar behavior across desktop and mobile
* Managing empty and populated states dynamically
* Formatting API duration and session data according to UI requirements

---

# Future Improvements

* Add authentication flow
* Add charts and analytics
* Add dark mode
* Add backend feedback API integration
* Add toast notifications
* Improve accessibility

---

# Author

Gopal Mishra
