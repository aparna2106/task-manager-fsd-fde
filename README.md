# Smart Task Manager

A clean, responsive **Smart Task Manager** web application built with **Next.js App Router**, **React**, **TypeScript**, and **Tailwind CSS** to help manage employees' daily activities without spreadsheets.

---

## Project Overview & Business Purpose

Teams often rely on ad-hoc spreadsheets or chat messages to track daily employee tasks, which quickly leads to outdated statuses and missed deadlines. **Smart Task Manager** provides a single, structured dashboard where managers or team members can create, organize, prioritize, update, filter, and track daily tasks in real time with clear visual feedback.

---

## Features

- **Full Task CRUD (In-Memory):** Create, view, edit, and delete employee tasks from a unified dashboard.
- **Controlled Task Form:** Structured inputs for Task Title, Task Description, Priority (`Low`, `Medium`, `High` — defaults to `Medium`), and an optional Due Date with an accessible calendar picker trigger.
- **Manual Title Validation:** Prevents invalid submissions with clear inline error feedback.
- **Status Management:** One-click toggling between `Pending` and `Completed` with color-coded badges and strikethrough styling for completed tasks.
- **Status Filtering:** Filter tasks by `All`, `Pending`, or `Completed` without altering the underlying task list, with filter-specific empty-state messages.
- **Live Dashboard Statistics:** Automatically calculates **Total Tasks**, **Pending**, and **Completed** counts from the full task array.
- **Responsive Dark & Light Theme:** Mobile-first layout supporting both dark and light modes with no horizontal scrolling or overlapping controls.

---

## Technology Stack

- **Framework:** Next.js `16.5.3` (App Router)
- **UI Library:** React `19.3.1`
- **Language:** TypeScript `^5` (strict mode)
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **Linting:** ESLint `^10` (`eslint-config-next`)

---

## How Core Functionality Works

### CRUD Operations
- **Create:** `TaskForm` collects form fields and passes validated `TaskFormInput` up to `app/page.tsx` via `onAddTask`. `handleAddTask` generates a unique ID with `crypto.randomUUID()`, sets `status` to `"Pending"`, and appends immutably using `[...prevTasks, newTask]`.
- **Read:** `app/page.tsx` passes the filtered task array to `TaskList`, which renders `TaskCard` components using `.map()` and `key={task.id}`. Missing descriptions show *"No description provided"* and missing due dates show *"No due date"*.
- **Update (Edit):** Clicking **Edit** on a `TaskCard` sets `editingTask` in `app/page.tsx`. Using `key={editingTask?.id ?? "new"}` on `TaskForm` populates the form with the selected task's details, switches the heading to `"Edit Task"`, changes the submit button to `"Update Task"`, and reveals a **Cancel** button. Saving updates only the matching task via `.map()` while preserving its original `id` and `status`.
- **Delete:** Clicking **Delete** triggers a `window.confirm` prompt with the task's title. On confirmation, `handleDeleteTask` removes the task immutably using `.filter()`, resets the form if that task was being edited, and restores the empty-state message when no tasks remain.

### Task Title Validation Rules
- Empty titles are rejected.
- Whitespace-only titles are rejected (`title.trim()`).
- Titles with fewer than **3 characters** after `trim()` are rejected.
- An inline red error message (`role="alert"`) appears beneath the title input; invalid submissions do **not** clear the form.
- The error clears automatically as soon as the user corrects the title to at least 3 trimmed characters.
- Task description and due date remain optional.

### Pending & Completed Status Management
- Every `Pending` task card displays a green **Mark as Completed** button.
- Every `Completed` task card displays an amber **Mark as Pending** button and applies a subtle `line-through` style to the task title.
- Clicking the toggle button calls `handleToggleStatus(id)` in `app/page.tsx`, updating only the selected task's `status` immutably via `.map()`.

### Task Filtering & Dashboard Statistics
- `TaskFilter` provides `All` (default), `Pending`, and `Completed` buttons with an active state highlight and `onFilterChange` callback.
- `app/page.tsx` derives `filteredTasks` using `.filter()` without mutating the original `tasks` array, and `TaskList` displays tailored empty-state messages (`"No tasks added yet."`, `"No pending tasks."`, or `"No completed tasks yet."`).
- `TaskStats` always receives **Total Tasks**, **Pending**, and **Completed** counts derived from the original `tasks` array—so counts stay accurate regardless of which filter is active.

### Responsive Design
- Mobile-first Tailwind classes (`sm:` breakpoints, `min-w-0`, `break-words`, `overflow-x-hidden`) prevent horizontal overflow even with long task titles or descriptions.
- `TaskStats` stacks in 1 column on mobile and expands to 3 columns on `sm:`+ screens.
- `TaskForm` stacks `Priority` and `Due Date` on mobile and places them side-by-side on desktop.
- `TaskFilter` spans 3 equal columns across mobile screens and aligns inline on desktop.
- `TaskCard` places the status toggle full-width above side-by-side **Edit** and **Delete** buttons on mobile, and aligns all three buttons neatly in one row on desktop.

---

## Project Folder Structure

```text
smart-task-manager/
├── app/
│   ├── favicon.ico
│   ├── globals.css        # Tailwind CSS v4 import and theme variables
│   ├── layout.tsx         # Root HTML layout and Geist fonts
│   └── page.tsx           # Client Component dashboard (state, handlers, stats, layout)
├── components/
│   ├── TaskCard.tsx       # Individual task card with status toggle, Edit, and Delete
│   ├── TaskFilter.tsx     # All / Pending / Completed filter buttons
│   ├── TaskForm.tsx       # Controlled Add/Edit form with title validation & date picker
│   ├── TaskList.tsx       # Task list mapping and filter-aware empty states
│   └── TaskStats.tsx      # Total, Pending, and Completed summary cards
├── public/                # Static assets
├── types/
│   └── task.ts            # Task TypeScript interface
├── AI_USAGE.md            # Prompt history, AI changes, fixes, and learning log
├── eslint.config.mjs      # ESLint configuration
├── next.config.ts         # Next.js and Turbopack CSS configuration
├── package.json           # Project scripts and dependencies
├── README.md              # Project documentation
└── tsconfig.json          # TypeScript compiler configuration (@/* path alias)
```

---

## Installation & Running Locally

### Prerequisites
- Node.js (LTS recommended) and `npm` installed.

### Steps

1. **Navigate to the project directory:**
   ```bash
   cd smart-task-manager
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in your browser:**
   Visit [http://localhost:3000](http://localhost:3000).

5. **Optional — Run TypeScript and ESLint checks:**
   ```bash
   npx tsc --noEmit
   npm run lint
   ```

---

## Testing Evidence

### Automated Static Checks
- `npx tsc --noEmit` — **Passed** (exit code `0`) after the final code edit.
- `npm run lint` (`eslint`) — **Passed** (exit code `0`) after the final code edit.

### Manual Browser & Functional Testing
- **Status:** **Pending** — manual interactive browser verification (creating, validating, editing, deleting, toggling status, filtering, and checking mobile/desktop viewports) will be completed and recorded here after testing.

---

## Screenshots

- **Status:** **Pending** — desktop and mobile screenshots will be added after manual browser testing.
  - `[Pending: Desktop Dashboard Screenshot]`
  - `[Pending: Mobile Responsive View Screenshot]`

---

## Deployment & Repository Links

- **GitHub Repository:** `[Pending — Add GitHub repository URL]`
- **Vercel Live Deployment:** `[Pending — Add Vercel deployment URL]`

---

## Known Limitations

- **No Data Persistence:** Tasks are stored only in React `useState` memory; refreshing or closing the browser tab clears all tasks because there is no backend, database, or `localStorage` integration.
- **Single-User / Client-Only:** Designed as a client-side dashboard without authentication or multi-user synchronization.
- **Browser Confirmation Dialog:** Task deletion relies on the native `window.confirm` dialog rather than a custom modal component.
- **Default Root Metadata:** `app/layout.tsx` still retains the starter `"Create Next App"` page title and description metadata.
