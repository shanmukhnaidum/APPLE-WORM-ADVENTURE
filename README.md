# 🐛 Apple Worm Adventure

A full-stack gaming application where players control a worm, collect apples, complete levels, earn rewards and explore different game worlds.

## 🚀 Project Overview

Apple Worm Adventure is an interactive browser-based game developed using React and Django. It provides multiple levels, different game worlds, player accounts, achievements, challenges and progress tracking.

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

### Backend
- Python
- Django
- Django REST Framework

### Database
- MySQL

### Mobile Application
- Capacitor
- Android

### Tools
- Git
- GitHub
- VS Code
- Postman

## ✨ Key Features

- User registration and login.
- 50 playable levels across 5 different worlds.
- Interactive worm movement and apple collection.
- Multiple apple types and scoring system.
- Collision detection and level completion.
- Player dashboard and game history.
- Achievements and rewards.
- Daily challenges.
- Leaderboard.
- Wallet functionality.
- Background music and game sound effects.
- Responsive user interface.
- Android application support through Capacitor.

## 🌍 Game Worlds

1. Green Meadows (Levels 1–10)
2. Apple Forest (Levels 11–20)
3. Desert Adventure (Levels 21–30)
4. Frozen Kingdom (Levels 31–40)
5. Lava World (Levels 41–50)

## 📁 Project Structure

```text
APPLE-WORM-ADVENTURE/
│
├── accounts/
├── achievements/
├── advertisements/
├── challenges/
├── config/
├── frontend/
│   ├── android/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       └── services/
│
├── games/
├── leaderboard/
├── levels/
├── players/
├── progress/
├── rewards/
├── wallet/
│
├── manage.py
├── requirements.txt
└── .gitignore
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/shanmukhnaidum/APPLE-WORM-ADVENTURE.git
cd APPLE-WORM-ADVENTURE
```

### 2. Backend Setup

Create a virtual environment:

```bash
python -m venv .venv
```

Activate it on Windows:

```powershell
.venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Environment Configuration

Create a `.env` file in the project root and configure your Django secret key and database credentials.

```env
SECRET_KEY=your_django_secret_key
DB_NAME=your_database_name
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_HOST=127.0.0.1
DB_PORT=3306
```

Do not upload your actual `.env` file to GitHub.

### 4. Database Migration

```bash
python manage.py migrate
```

### 5. Start Django Backend

```bash
python manage.py runserver
```

Backend runs at:

`http://127.0.0.1:8000/`

### 6. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 👨‍💻 Developer

**Developed by:** Shanmukh Naidu majji


**Project:** Apple Worm Adventure

**GitHub Repository:**  
https://github.com/shanmukhnaidum/APPLE-WORM-ADVENTURE
