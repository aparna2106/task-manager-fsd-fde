import type { Task } from "@/types/task";
import type { TaskFilterOption } from "./TaskFilter";
import { TaskCard } from "./TaskCard";

interface TaskListProps {
  tasks: Task[];
  totalTasks: number;
  activeFilter: TaskFilterOption;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

const emptyMessages: Record<
  TaskFilterOption,
  { title: string; subtitle: string }
> = {
  All: {
    title: "No tasks added yet.",
    subtitle: "Employee tasks will appear here once created.",
  },
  Pending: {
    title: "No pending tasks.",
    subtitle: "All current tasks are completed, or none match this filter.",
  },
  Completed: {
    title: "No completed tasks yet.",
    subtitle: "Mark a pending task as completed to see it here.",
  },
};

export function TaskList({
  tasks,
  totalTasks,
  activeFilter,
  onEditTask,
  onDeleteTask,
  onToggleStatus,
}: TaskListProps) {
  if (tasks.length === 0) {
    const message =
      totalTasks === 0 ? emptyMessages.All : emptyMessages[activeFilter];

    return (
      <section
        aria-label="Task List"
        className="rounded-xl border border-dashed border-zinc-300 bg-white p-6 text-center dark:border-zinc-700 dark:bg-zinc-900 sm:p-8"
      >
        <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
          {message.title}
        </p>
        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
          {message.subtitle}
        </p>
      </section>
    );
  }

  return (
    <section aria-label="Task List" className="space-y-3">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={onEditTask}
          onDelete={onDeleteTask}
          onToggleStatus={onToggleStatus}
        />
      ))}
    </section>
  );
}
