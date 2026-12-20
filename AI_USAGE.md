# AI Usage Log — Smart Task Manager

## Overview

- **AI Tool Used:** Google Antigravity
- **Purpose of Using AI:** Step-by-step React and Next.js App Router mentorship, designing clean TypeScript interfaces and typed component props, building responsive Tailwind CSS layouts, debugging compiler/UI issues, and maintaining clear documentation for interview readiness.

### Files Created and Modified
- `types/task.ts` — Created the `Task` interface.
- `components/TaskStats.tsx` — Created summary statistics cards (`Total Tasks`, `Pending`, `Completed`).
- `components/TaskForm.tsx` — Created and expanded from placeholder to a controlled Add/Edit form with manual title validation and a dark-mode-compatible calendar picker button.
- `components/TaskCard.tsx` — Created task card displaying title, description, priority/status badges, due date fallback, and **Mark as Completed/Pending**, **Edit**, and **Delete** buttons.
- `components/TaskList.tsx` — Created task list mapping with `task.id` keys and filter-specific empty-state messages.
- `components/TaskFilter.tsx` — Created `All`, `Pending`, and `Completed` filter controls.
- `app/page.tsx` — Converted to the `"use client"` dashboard managing `tasks`, `activeFilter`, and `editingTask` state.
- `README.md` — Replaced starter template with complete project documentation.
- `AI_USAGE.md` — Recorded development sessions, prompts, fixes, verification results, and learning reflections.

### Concepts Learned Independently
- **Next.js App Router Client Boundaries:** Understanding why `"use client";` is needed when a component uses `useState` or browser event handlers (`onClick`, `onChange`, `onSubmit`).
- **Lifting State Up & One-Way Data Flow:** Keeping `tasks`, `activeFilter`, and `editingTask` in `app/page.tsx` so `TaskStats`, `TaskForm`, `TaskFilter`, and `TaskList` stay synchronized via typed props and callback functions.
- **TypeScript Modeling:** Using string literal union types (`"Low" | "Medium" | "High"`, `"Pending" | "Completed"`), `Omit<Task, "id" | "status">`, and `Record<...>` lookup maps for badge styling.
- **Controlled Forms & Immutable State Updates:** Updating form fields with `{ ...prev, [name]: value }`, adding tasks with `[...prevTasks, newTask]`, editing/toggling tasks with `.map()`, and deleting/filtering tasks with `.filter()`.
- **Resetting Form State via `key`:** Using `key={editingTask?.id ?? "new"}` on `TaskForm` so React cleanly resets and populates form state on edit, update, cancel, or delete without `useEffect` state-sync issues.
- **Derived State:** Computing `totalCount`, `pendingCount`, `completedCount`, and `filteredTasks` directly from `tasks` instead of storing duplicate state.

### How AI-Generated Code Was Reviewed and Understood
- Inspected every created and updated file line-by-line to trace how props and callbacks connect `app/page.tsx` to each child component.
- Checked edge cases manually in code: whitespace-only validation, preserving original `id` and `status` during edits, resetting the form if an edited task is deleted, and deriving stats from the unfiltered `tasks` array.
- Verified TypeScript types and lint rules after each stage using `npx tsc --noEmit` and `npm run lint` before proceeding to the next feature.

---

## Session 1: Initial Data Model & Component Structure (2026-12-20)

### Prompt Summary
- Create `types/task.ts` with the `Task` interface (`id`, `title`, `description`, `priority`, `status`, `dueDate`).
- Create placeholder components in `components/`: `TaskForm.tsx`, `TaskCard.tsx`, `TaskList.tsx`, `TaskFilter.tsx`, and `TaskStats.tsx`.
- Prepare `app/page.tsx` as the main dashboard with heading `"Smart Task Manager"`, `useState`, and a Client Component boundary, without full CRUD yet.

### Changes Made
- Created `types/task.ts` with the `Task` interface.
- Created `components/TaskForm.tsx`, `components/TaskCard.tsx`, `components/TaskList.tsx`, `components/TaskFilter.tsx`, and `components/TaskStats.tsx` with typed props and Tailwind CSS styling.
- Updated `app/page.tsx` as a Client Component holding initial `tasks` and `activeFilter` state and rendering the dashboard layout.

---

## Session 2: Controlled Task Form (`TaskForm.tsx`) (2026-12-20)

### Prompt
> Replace the placeholder in `components/TaskForm.tsx` with a controlled task form containing:
> - Task Title – text input.
> - Task Description – textarea.
> - Priority – dropdown with Low, Medium and High.
> - Due Date – optional date input.
> - Add Task button.
>
> Use a typed form state object, React `useState`, `value`, `onChange`, a reusable change handler and the spread operator. Set `Medium` as the default priority. Use `onSubmit` and `preventDefault()`. Preserve the existing dark theme, dashboard layout, statistics cards and filter buttons. Make the form responsive on desktop and mobile. Do not implement validation or CRUD operations yet. Explain the modified code in beginner-friendly language. Record the prompt and changes in `AI_USAGE.md`. Run TypeScript and ESLint checks.

### Changes Made
- Updated `components/TaskForm.tsx`:
  - Added `"use client";` directive and `useState` for a typed `TaskFormState` object (`title`, `description`, `priority`, `dueDate`) initialized with `priority: "Medium"`.
  - Implemented a reusable `handleChange` function using `event.target.name`, `event.target.value`, and the spread operator (`{ ...prev, [name]: value }`) across the text input, textarea, select dropdown, and date input.
  - Added `handleSubmit` using `onSubmit` and `event.preventDefault()` without validation or CRUD mutations yet.
  - Styled all fields with responsive Tailwind CSS (`grid-cols-1 sm:grid-cols-2`, `w-full sm:w-auto`) matching the existing dark theme.
- Created `AI_USAGE.md` to record prompts and changes.

### Verification Results
- `npx tsc --noEmit` — passed (`tsc exit: 0`)
- `npm run lint` (`eslint`) — passed (`lint exit: 0`)

---

## Session 3: Form Validation, Create & Read Operations (Step 6) (2026-12-20)

### Prompt Summary
- Add manual title validation to `TaskForm.tsx` (reject empty, whitespace-only, and `< 3` trimmed characters; red error message below title; keep due date optional; clear error when corrected; do not reset on invalid submit).
- Connect `TaskForm.tsx` to `app/page.tsx` via `onAddTask`, generate `crypto.randomUUID()`, set default status to `"Pending"`, append immutably with spread and functional state updates, and reset fields (with priority reset to `"Medium"`) on valid submit.
- Pass `tasks` to `TaskList.tsx`, render `TaskCard.tsx` using `map()` and `task.id` keys, show priority/status badges and `"No due date"` fallback, preserve empty state, and derive Total/Pending/Completed stats automatically.
- Do not add Edit, Delete, status toggling, or filtering yet. Run TypeScript and ESLint checks.

### Changes Made
- Updated `components/TaskForm.tsx`:
  - Exported `NewTaskInput` (`Omit<Task, "id" | "status">`) and added typed `onAddTask` callback prop.
  - Added `titleError` state and validation in `handleSubmit` rejecting empty, whitespace-only, and `< 3`-character trimmed titles with a red alert message below the title input.
  - Cleared `titleError` in `handleChange` once `value.trim().length >= 3`.
  - Reset `formData` to `initialFormState` (including `priority: "Medium"`) only after a valid submission.
- Updated `app/page.tsx`:
  - Switched `tasks` state to `[tasks, setTasks]`.
  - Added `handleAddTask` creating a `Task` with `id: crypto.randomUUID()` and `status: "Pending"`, updating state immutably via `setTasks((prevTasks) => [...prevTasks, newTask])`, and passing `onAddTask={handleAddTask}` to `<TaskForm />`.
- Updated `components/TaskCard.tsx`:
  - Added typed `priorityStyles` (`Low`, `Medium`, `High`) and `statusStyles` (`Pending`, `Completed`) badge styles.
  - Added `"No due date"` fallback when `task.dueDate` is empty and `"No description provided"` fallback when `task.description` is empty.

### Verification Results
- `npx tsc --noEmit` — passed (`tsc exit: 0`)
- `npm run lint` (`eslint`) — passed (`lint exit: 0`)

---

## Session 4: Due Date Calendar Icon Fix (2026-12-20)

### Prompt Summary
- Request: *"i need a clalender in due date"* — add a visible calendar picker trigger to the Due Date input in `components/TaskForm.tsx`.

### Error / Issue Encountered & Solution
- **Issue:** In dark mode (`dark:bg-zinc-950`), the native `<input type="date">` browser calendar icon rendered dark-on-dark and was hard to see/trigger.
- **Solution:** Updated `components/TaskForm.tsx` to add `dueDateInputRef` (`useRef<HTMLInputElement>(null)`), `handleOpenCalendar` (`input.showPicker()` with `focus()` fallback), `dark:[color-scheme:dark]` on the date input, hid the duplicate native webkit indicator, and added an accessible calendar SVG button beside the input.

### Verification Results
- `npx tsc --noEmit` — passed (`tsc exit: 0`)
- `npm run lint` (`eslint`) — passed (`lint exit: 0`)

---

## Session 5: Edit and Delete Functionality (2026-12-20)

### Prompt Summary
- Add Edit functionality (blue Edit button on cards, populate form with selected task, `"Edit Task"` heading, `"Update Task"` button, Cancel button, title-only validation, immutable `map()` update preserving `id` and `status`, no duplicates, reset after update or cancel).
- Add Delete functionality (red Delete button on cards, confirmation message before deletion, immutable `filter()` removal, automatic count updates, reset form if the task being edited is deleted, keep empty-state message when no tasks remain).
- Manage editing state in `app/page.tsx`, use typed callback props across `TaskForm`, `TaskList`, and `TaskCard`, preserve `Task` interface, dark theme, and responsive layout, and do not add status toggling or filtering yet.

### Changes Made
- Updated `components/TaskCard.tsx`:
  - Extended `TaskCardProps` with `onEdit: (task: Task) => void` and `onDelete: (id: string) => void`.
  - Added a blue **Edit** button (`bg-blue-600`) and a red **Delete** button (`bg-red-600`) in a responsive card footer row.
- Updated `components/TaskList.tsx`:
  - Extended `TaskListProps` with `onEditTask` and `onDeleteTask` and forwarded them to each `<TaskCard />`.
- Updated `components/TaskForm.tsx`:
  - Replaced `NewTaskInput` with `TaskFormInput`, added `onUpdateTask` and `onCancelEdit` props, initialized `formData` from `editingTask` when present, switched heading to `"Edit Task"` and submit label to `"Update Task"`, added a **Cancel** button while editing, and kept title-only validation.
- Updated `app/page.tsx`:
  - Added `editingTask` state (`useState<Task | null>(null)`), `handleStartEdit`, `handleUpdateTask` (using `map()` while preserving `id` and `status`), `handleCancelEdit`, and `handleDeleteTask` (showing `window.confirm` before removing via `filter()` and resetting `editingTask` to `null` if the deleted task was being edited).
  - Passed `key={editingTask?.id ?? "new"}` to `<TaskForm />` so form state cleanly syncs and resets without `useEffect` state-sync issues.

### Verification Results
- `npx tsc --noEmit` — passed (`tsc exit: 0`)
- `npm run lint` (`eslint`) — passed (`lint exit: 0`)

---

## Session 6: Task Status Toggle (Step 8) (2026-12-20)

### Prompt Summary
- Add `"Mark as Completed"` (green button) on Pending tasks and `"Mark as Pending"` (amber button) on Completed tasks.
- Toggle status between `"Pending"` and `"Completed"` immutably with `map()` and unique task ID in `handleToggleStatus` inside `app/page.tsx`, preserving all other task fields.
- Automatically update Pending and Completed counts while keeping Total unchanged.
- Display Pending in amber, Completed in green, and apply a subtle strikethrough to completed task titles.
- Pass typed callbacks through `TaskList.tsx` to `TaskCard.tsx`; do not modify existing validation/CRUD or implement filtering yet.

### Changes Made
- Updated `app/page.tsx`:
  - Added `handleToggleStatus(id: string)` using `setTasks((prevTasks) => prevTasks.map(...))` to toggle only the matching task's `status` between `"Pending"` and `"Completed"` while keeping all other fields unchanged.
  - Passed `onToggleStatus={handleToggleStatus}` to `<TaskList />`.
- Updated `components/TaskList.tsx`:
  - Added `onToggleStatus: (id: string) => void` to `TaskListProps` and forwarded it to `<TaskCard />`.
- Updated `components/TaskCard.tsx`:
  - Added `onToggleStatus: (id: string) => void` to `TaskCardProps`.
  - Applied subtle strikethrough (`line-through text-zinc-400 dark:text-zinc-500`) to completed task titles.
  - Added the status toggle button aligned with **Edit** and **Delete**: green `"Mark as Completed"` for Pending tasks and amber `"Mark as Pending"` for Completed tasks.

### Verification Results
- `npx tsc --noEmit` — passed (`tsc exit: 0`)
- `npm run lint` (`eslint`) — passed (`lint exit: 0`)

---

## Session 7: Task Filtering & Statistics Verification (2026-12-20)

### Prompt Summary
- Make `All`, `Pending`, and `Completed` filter buttons functional in `TaskFilter.tsx` with `"All"` as default, active highlight, typed props, and `onFilterChange`.
- Manage `activeFilter` state in `app/page.tsx`, derive `filteredTasks` using `filter()` without mutating `tasks`, and pass `filteredTasks` to `TaskList.tsx`.
- Show appropriate empty-state messages in `TaskList.tsx` when no tasks match the selected filter.
- Calculate `Total Tasks`, `Pending`, and `Completed` counts from the original `tasks` array so counts update automatically across create, edit, delete, and toggle operations.
- Preserve dark theme, responsive layout, and existing functionality without extra dependencies.

### Changes Made
- Updated `components/TaskFilter.tsx`:
  - Added `onFilterChange: (filter: TaskFilterOption) => void` to `TaskFilterProps`, `aria-pressed={isActive}`, and `onClick={() => onFilterChange(option)}`.
- Updated `components/TaskList.tsx`:
  - Added `totalTasks: number` and `activeFilter: TaskFilterOption` to `TaskListProps` to display filter-specific empty-state messages (`"No tasks added yet."`, `"No pending tasks."`, or `"No completed tasks yet."`).
- Updated `app/page.tsx`:
  - Switched `activeFilter` state to `[activeFilter, setActiveFilter]` (default `"All"`), added `handleFilterChange`, derived `filteredTasks` with `tasks.filter(...)`, kept `TaskStats` counts derived from the original `tasks` array, and wired props to `TaskFilter` and `TaskList`.

### Error Encountered & Solution
- **Error:** `npx tsc --noEmit` failed with exit code `2` (`components/TaskCard.tsx(3,9): error TS2304: Cannot find name 'Task'`) because `import type { Task } from "@/types/task";` had been removed from line 1 of `components/TaskCard.tsx`.
- **Solution:** Restored `import type { Task } from "@/types/task";` at the top of `components/TaskCard.tsx` and re-ran `npx tsc --noEmit`.

### Verification Results
- `npx tsc --noEmit` — passed after fix (`tsc exit: 0`)
- `npm run lint` (`eslint`) — passed (`lint exit: 0`)

---

## Session 8: Responsive Design Review & Polish (2026-12-20)

### Prompt Summary
- Review and improve responsive design across dashboard statistics, task form, filter buttons, and task cards while preserving dark theme, CRUD functionality, validation, filters, and statistics without adding dependencies.
- Prevent horizontal scrolling and overlapping elements; keep spacing, padding, and typography consistent across mobile and desktop.
- Run TypeScript and ESLint checks and update `AI_USAGE.md`.

### Changes Made
- Updated `app/page.tsx`:
  - Added `overflow-x-hidden` on the outer page wrapper, `min-w-0` on `<main>`, and responsive padding/heading scale (`py-6 sm:py-10`, `text-2xl sm:text-3xl`).
- Updated `components/TaskStats.tsx`:
  - Added `min-w-0` and consistent responsive spacing/padding (`gap-3 sm:gap-4`, `p-4 sm:p-5`) across the 3 stat cards (`grid-cols-1 sm:grid-cols-3`).
- Updated `components/TaskForm.tsx`:
  - Standardized card padding (`p-4 sm:p-5`), added `min-w-0` to the `Priority` and `Due Date` grid columns, and added `min-w-0 appearance-none` to the `<input type="date">` so mobile date fields never overflow horizontally.
- Updated `components/TaskFilter.tsx`:
  - Changed the filter bar to `grid w-full grid-cols-3 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center` with `whitespace-nowrap text-center` so `All`, `Pending`, and `Completed` span evenly on mobile and sit inline on desktop.
- Updated `components/TaskList.tsx`:
  - Standardized empty-state padding (`p-6 sm:p-8`).
- Updated `components/TaskCard.tsx`:
  - Added `min-w-0`, `flex-1`, and `break-words` to the title/description container and `shrink-0 whitespace-nowrap` to badges so long strings wrap cleanly without overlapping or causing horizontal scroll.
  - Updated the action button group to `grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center` with `col-span-2 sm:col-span-1` on the status toggle button so it spans full width above side-by-side **Edit** and **Delete** buttons on mobile, and all three align horizontally on desktop.

### Verification Results
- `npx tsc --noEmit` — passed (`tsc exit: 0`)
- `npm run lint` (`eslint`) — passed (`lint exit: 0`)

---

## Session 9: Final Project Documentation (2026-12-20)

### Prompt Summary
- Create/update `README.md` with complete Smart Task Manager documentation (overview, features, tech stack, CRUD, validation, status management, filtering, stats, responsive design, folder structure, local run instructions, pending testing/screenshots placeholders, GitHub/Vercel link placeholders, and known limitations).
- Update `AI_USAGE.md` preserving all prior records and documenting tool used (`Google Antigravity`), purpose, prompts, files changed, errors/solutions, verification, concepts learned, and code review process.
- Do not modify application functionality, push to GitHub, or deploy.

### Changes Made
- Updated `README.md` with full beginner-friendly project documentation and pending placeholders for manual testing, screenshots, GitHub URL, and Vercel URL.
- Updated `AI_USAGE.md` with the overall summary, concepts learned, code review approach, and Session 9 documentation entry while preserving Sessions 1–8.

### Verification Status
- Automated TypeScript (`npx tsc --noEmit`) and ESLint (`npm run lint`) checks passed in Session 8 prior to these Markdown-only documentation updates.
- Manual browser testing and screenshots remain **Pending**.
