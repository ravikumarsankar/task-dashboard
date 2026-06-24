# Task Management Dashboard

A responsive task management dashboard built with React and Vite. Create, edit, filter, and sort tasks with persistent storage in the browser.

## Features

- **Task management** — Add, edit, and delete tasks via a modal form
- **Status tracking** — Pending, In Progress, and Completed states
- **Summary cards** — Live counts for each status at the top of the page
- **Filter & sort** — Filter by status and sort by due date (earliest or latest first)
- **Routing** — All Tasks (`/`) and Completed Tasks (`/completed`) views
- **Persistence** — Tasks saved to `localStorage` and restored on refresh
- **Sample data** — Four starter tasks load automatically on first visit
- **Responsive layout** — Grid on desktop, stacked layout on mobile

## Tech Stack

- React 19
- Vite
- React Router
- Context API (no prop drilling)
- Custom `useLocalStorage` hook
- Plain CSS (no UI libraries)

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install & run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Other scripts

```bash
npm run build    # Production build
npm run preview  # Preview production build locally
npm run lint     # Run Oxlint
```

## Project Structure

```
src/
├── components/
│   ├── Header.jsx         # Navigation and Add Task button
│   ├── TaskCard.jsx       # Individual task display with edit/delete
│   ├── TaskForm.jsx       # Shared add/edit form with validation
│   ├── TaskSummary.jsx    # Status count cards
│   └── StatusFilter.jsx   # Status filter dropdown
├── context/
│   └── TaskContext.jsx    # Global task state and CRUD actions
├── pages/
│   ├── AllTasks.jsx       # Main dashboard with filter and sort
│   └── CompletedTasks.jsx # Completed tasks only
├── hooks/
│   └── useLocalStorage.js # localStorage sync hook
├── styles/
│   └── dashboard.css      # App styles
├── data/
│   └── sampleTasks.js     # Default tasks for first-time users
├── App.jsx                # Router, provider, and modal setup
└── main.jsx               # App entry point
```

## Task Model

Each task has the following shape:

```js
{
  id: string,           // Generated with Date.now()
  title: string,        // Required
  description: string,
  status: "Pending" | "In Progress" | "Completed",
  dueDate: string       // Required (YYYY-MM-DD)
}
```

## Routes

| Path          | Page             | Description                    |
|---------------|------------------|--------------------------------|
| `/`           | All Tasks        | Full task list with filter/sort |
| `/completed`  | Completed Tasks  | Completed tasks only           |

## Local Storage

Tasks are stored under the key `task-dashboard-tasks`. On the first visit (when no saved data exists), sample tasks from `src/data/sampleTasks.js` are loaded automatically.

To reset the app to its initial state, clear the key in your browser dev tools:

```js
localStorage.removeItem('task-dashboard-tasks');
```

Then refresh the page.

## Form Validation

The task form requires:

- **Title** — cannot be empty
- **Due Date** — must be selected

Validation errors appear beneath the relevant fields.
