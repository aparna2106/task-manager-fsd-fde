"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import type { Task } from "@/types/task";

export type TaskFormInput = Omit<Task, "id" | "status">;

interface TaskFormProps {
  onAddTask: (taskData: TaskFormInput) => void;
  onUpdateTask: (taskData: TaskFormInput) => void;
  onCancelEdit: () => void;
  editingTask?: Task | null;
}

interface TaskFormState {
  title: string;
  description: string;
  priority: Task["priority"];
  dueDate: string;
}

const initialFormState: TaskFormState = {
  title: "",
  description: "",
  priority: "Medium",
  dueDate: "",
};

export function TaskForm({
  onAddTask,
  onUpdateTask,
  onCancelEdit,
  editingTask = null,
}: TaskFormProps) {
  const [formData, setFormData] = useState<TaskFormState>(() =>
    editingTask
      ? {
          title: editingTask.title,
          description: editingTask.description,
          priority: editingTask.priority,
          dueDate: editingTask.dueDate,
        }
      : initialFormState
  );
  const [titleError, setTitleError] = useState<string>("");
  const dueDateInputRef = useRef<HTMLInputElement>(null);

  function handleOpenCalendar() {
    const input = dueDateInputRef.current;
    if (!input) return;

    try {
      if (typeof input.showPicker === "function") {
        input.showPicker();
      } else {
        input.focus();
      }
    } catch {
      input.focus();
    }
  }

  function handleChange(
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "title" && titleError && value.trim().length >= 3) {
      setTitleError("");
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedTitle = formData.title.trim();

    if (!trimmedTitle) {
      setTitleError("Task title is required and cannot be empty.");
      return;
    }

    if (trimmedTitle.length < 3) {
      setTitleError("Task title must be at least 3 characters long.");
      return;
    }

    const payload: TaskFormInput = {
      title: trimmedTitle,
      description: formData.description.trim(),
      priority: formData.priority,
      dueDate: formData.dueDate,
    };

    if (editingTask) {
      onUpdateTask(payload);
    } else {
      onAddTask(payload);
      setFormData(initialFormState);
    }

    setTitleError("");
  }

  function handleCancel() {
    setTitleError("");
    setFormData(initialFormState);
    onCancelEdit();
  }

  return (
    <section
      aria-label="Task Form"
      className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-5"
    >
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
        {editingTask ? "Edit Task" : "Add New Task"}
      </h2>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div>
          <label
            htmlFor="task-title"
            className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            Task Title
          </label>
          <input
            id="task-title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            aria-invalid={Boolean(titleError)}
            aria-describedby={titleError ? "task-title-error" : undefined}
            placeholder="e.g., Review weekly employee timesheets"
            className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 ${
              titleError
                ? "border-red-500 focus:border-red-500 dark:border-red-500 dark:focus:border-red-400"
                : "border-zinc-300 focus:border-zinc-900 dark:border-zinc-700 dark:focus:border-zinc-400"
            }`}
          />
          {titleError ? (
            <p
              id="task-title-error"
              role="alert"
              className="mt-1.5 text-sm text-red-600 dark:text-red-400"
            >
              {titleError}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="task-description"
            className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            Task Description
          </label>
          <textarea
            id="task-description"
            name="description"
            rows={3}
            value={formData.description}
            onChange={handleChange}
            placeholder="Add details or instructions for this task..."
            className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-400"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <label
              htmlFor="task-priority"
              className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Priority
            </label>
            <select
              id="task-priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-400"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="min-w-0">
            <label
              htmlFor="task-due-date"
              className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Due Date (Optional)
            </label>
            <div className="relative mt-1.5">
              <input
                ref={dueDateInputRef}
                id="task-due-date"
                name="dueDate"
                type="date"
                value={formData.dueDate}
                onChange={handleChange}
                className="w-full min-w-0 appearance-none rounded-lg border border-zinc-300 bg-white py-2 pr-10 pl-3.5 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:[color-scheme:dark] dark:focus:border-zinc-400 [&::-webkit-calendar-picker-indicator]:hidden"
              />
              <button
                type="button"
                onClick={handleOpenCalendar}
                aria-label="Open due date calendar"
                className="absolute inset-y-0 right-0 flex items-center px-3 text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                  <line x1="16" x2="16" y1="2" y2="6" />
                  <line x1="8" x2="8" y1="2" y2="6" />
                  <line x1="3" x2="21" y1="10" y2="10" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
          {editingTask ? (
            <button
              type="button"
              onClick={handleCancel}
              className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 sm:w-auto"
            >
              Cancel
            </button>
          ) : null}

          <button
            type="submit"
            className="w-full rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300 sm:w-auto"
          >
            {editingTask ? "Update Task" : "Add Task"}
          </button>
        </div>
      </form>
    </section>
  );
}
