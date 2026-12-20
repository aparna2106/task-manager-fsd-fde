import type { Task } from "@/types/task";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

const priorityStyles: Record<Task["priority"], string> = {
  Low: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300",
  Medium: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  High: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300",
};

const statusStyles: Record<Task["status"], string> = {
  Pending: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  Completed:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
};

export function TaskCard({
  task,
  onEdit,
  onDelete,
  onToggleStatus,
}: TaskCardProps) {
  const isCompleted = task.status === "Completed";

  return (
    <article className="min-w-0 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1 space-y-1">
          <h3
            className={`break-words text-base font-semibold ${isCompleted
              ? "text-zinc-400 line-through dark:text-zinc-500"
              : "text-zinc-900 dark:text-zinc-50"
              }`}
          >
            {task.title}
          </h3>
          {task.description ? (
            <p className="break-words text-sm text-zinc-600 dark:text-zinc-400">
              {task.description}
            </p>
          ) : (
            <p className="text-sm italic text-zinc-400 dark:text-zinc-500">
              No description provided
            </p>
          )}
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <span
            className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${priorityStyles[task.priority]}`}
          >
            {task.priority} Priority
          </span>
          <span
            className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[task.status]}`}
          >
            {task.status}
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 border-t border-zinc-100 pt-3 dark:border-zinc-800 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          Due: {task.dueDate ? task.dueDate : "No due date"}
        </span>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
          <button
            type="button"
            onClick={() => onToggleStatus(task.id)}
            className={`col-span-2 whitespace-nowrap rounded-md px-3 py-1.5 text-center text-xs font-medium transition-colors sm:col-span-1 ${isCompleted
              ? "bg-amber-600 text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-zinc-950 dark:hover:bg-amber-400"
              : "bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500"
              }`}
          >
            {isCompleted ? "Mark as Pending" : "Mark as Completed"}
          </button>
          <button
            type="button"
            onClick={() => onEdit(task)}
            className="whitespace-nowrap rounded-md bg-blue-600 px-3 py-1.5 text-center text-xs font-medium text-white transition-colors hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => onDelete(task.id)}
            className="whitespace-nowrap rounded-md bg-red-600 px-3 py-1.5 text-center text-xs font-medium text-white transition-colors hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-500"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
