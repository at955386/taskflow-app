# ⚡ TaskFlow — Smart Task Management App

A modern, full-featured Task Management Application built with multiple frontend technologies.

![TaskFlow](https://img.shields.io/badge/TaskFlow-v1.0.0-7c3aed?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Angular](https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white)

## 🚀 Live Demo

Open `index.html` in any modern browser — no build tools required for the main app!

---

## ✨ Features

- ✅ **Create, Read, Update, Delete** tasks (full CRUD)
- 🔍 **Search** tasks by title, description, or category
- 🏷️ **Filter** by status (Pending / In Progress / Completed)
- 🔥 **Priority Levels** — High, Medium, Low with visual indicators
- 📊 **Progress Tracking** with animated progress bar
- 💾 **LocalStorage Persistence** — data saved in browser
- 📱 **Fully Responsive** — works on mobile, tablet, desktop
- 🌙 **Dark Theme** with purple gradient aesthetic
- ⚡ **Smooth Animations** on card entry and interactions

---

## 🛠️ Technologies Used

| Technology | Usage |
|---|---|
| **HTML5** | Semantic markup, structure, accessibility |
| **CSS3** | Flexbox, Grid, CSS Variables, Animations, Responsive Design |
| **JavaScript (ES6+)** | Core app logic, DOM manipulation, LocalStorage, Event handling |
| **React** | `TaskStats` dashboard widget component (`react-components/`) |
| **Angular** | `TaskFilterComponent` + `TaskService` for enterprise-grade filtering (`angular-components/`) |

---

## 📁 Project Structure

```
taskflow-app/
├── index.html                          # Main HTML entry point
├── README.md                           # Project documentation
├── css/
│   └── style.css                       # Main stylesheet (CSS3)
├── js/
│   └── app.js                          # Core JavaScript logic
├── react-components/
│   └── TaskStats.jsx                   # React stats dashboard widget
└── angular-components/
    └── task-filter.component.ts        # Angular filter component + TaskService
```

---

## 🏃 Getting Started

### Option 1: Direct Browser (Recommended)
```bash
# Just open index.html in your browser!
# No installation needed.
open index.html
```

### Option 2: Local Server
```bash
# Using Python
python -m http.server 3000

# Using Node.js
npx serve .

# Then visit: http://localhost:3000
```

---

## 🔧 React Component Usage

```jsx
import TaskStats from './react-components/TaskStats.jsx';

// Use in your React app:
function App() {
  const tasks = [...]; // your tasks array
  return <TaskStats tasks={tasks} />;
}
```

---

## 🔧 Angular Component Usage

```typescript
// app.module.ts
import { TaskFilterComponent } from './angular-components/task-filter.component';
import { TaskService } from './angular-components/task-filter.component';

// In your component template:
// <app-task-filter [resultCount]="tasks.length" (filterChanged)="onFilter($event)"></app-task-filter>

// Inject TaskService:
constructor(private taskService: TaskService) {}
```

---

## 📸 Key Screens

- **Dashboard** — Stats cards, progress bar, task board grid
- **Task Cards** — Priority indicator, status badge, due date, category
- **Add/Edit Modal** — Full form with priority, status, due date, category
- **Sidebar Navigation** — Filter by status and priority
- **Search** — Real-time filtering across all task fields

---

## 🎨 Design System

- **Primary Font:** Syne (headings)
- **Body Font:** DM Sans
- **Primary Color:** `#7c3aed` (Purple)
- **Accent Color:** `#06b6d4` (Cyan)
- **Background:** `#0d0d14` (Deep Dark)
- **Theme:** Dark mode with gradient accents

---

## 👨‍💻 Author

Built with ❤️ using HTML5, CSS3, JavaScript, React & Angular

---

## 📄 License

MIT License — Free to use and modify
