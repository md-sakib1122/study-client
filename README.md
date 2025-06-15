# 📘 study+

**study+** is a modern online group study platform empowering students to collaborate, create, submit, and grade assignments—fostering peer-based learning, accountability, and academic growth.

---

## 🌐 Live Demo

[![Live Website](https://storied-rugelach-1fc578.netlify.app)](https://storied-rugelach-1fc578.netlify.app)

---

## 🎯 Why study+?

study+ enables group-based academic collaboration where every user is a peer. The platform lets you:

- **Create** and assign homework/assignments
- **Attempt** assignments shared by others
- **Grade** submissions from fellow users

This peer-driven approach encourages both teaching and learning, building a collaborative academic culture.

---

## ✨ Features at a Glance

### 🚪 Authentication
- Secure login via **Firebase Email/Password** & **Google OAuth**
- JWT-protected routes
- User-friendly login, registration, and logout with validation & toast alerts

### 📝 Assignments
- Create assignments with title, description, marks, difficulty, thumbnail, and due date
- Responsive assignment cards
- Filter/search by difficulty (Easy, Medium, Hard)
- Update & delete (creator only)

### ✅ Submissions
- Submit assignments with Google Docs links & notes
- Track submissions by status, marks, and feedback
- Self-marking prevention

### 🧑‍🏫 Evaluation
- View pending submissions
- Grade & provide feedback (excluding your own)
- Automatic status updates

### 🧩 Extras
- Custom `PrivateRoute` for protection
- Responsive UI (Mobile, Tablet, Desktop)
- Dark/Light mode toggle
- Framer Motion animations
- SweetAlert & Toast feedback

---

## 📦 Tech Stack & NPM Packages

| Package               | Purpose                                             |
|-----------------------|-----------------------------------------------------|
| `react-router-dom`    | Routing & navigation                                |
| `firebase`            | Authentication                                      |
| `axios`               | API calls with JWT interceptors                     |
| `react-datepicker`    | Date selection in forms                             |
| `react-toastify`      | Toast notifications                                 |
| `framer-motion`       | Animations & transitions                            |
| `sweetalert2`         | Stylish alerts                                      |
| `classnames` (opt.)   | Conditional class handling                          |
| `jwt-decode`          | JWT decoding                                        |

---

## 📁 Project Structure

```bash
src/
├── assets/         # Images, icons
├── components/     # Shared UI components
├── context/        # Auth & Theme Contexts
├── features/       # Page-specific features
├── firebase/       # Firebase config/init
├── hooks/          # Custom React hooks
├── layout/         # Layout (Navbar, Footer, etc.)
├── privateRoute/   # Route protection logic
├── routes/         # Page routes/navigation
├── utilities/      # Utility functions
```

---

## 🔒 Environment Variables

All sensitive credentials are secured in `.env` and excluded via `.gitignore`.

```env
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-auth-domain
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your-id
VITE_FIREBASE_APP_ID=your-app-id
```

---

## 🚀 Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/your-username/study-client.git

# 2. Navigate into the project directory
cd study-client

# 3. Install dependencies
npm install

# 4. Create a `.env` file in the root directory and add your Firebase + API keys
touch .env
# Paste your credentials as shown above

# 5. Start the development server
npm run dev
```

---

> **Ready to collaborate, learn, and grow together? Try out study+ today!**
