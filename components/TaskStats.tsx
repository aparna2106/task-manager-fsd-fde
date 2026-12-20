interface TaskStatsProps {
  total: number;
  pending: number;
  completed: number;
}

export function TaskStats({ total, pending, completed }: TaskStatsProps) {
  return (
    <section
      aria-label="Task Statistics"
      className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4"
    >
      <div className="min-w-0 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-5">
        <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Total Tasks
        </p>
        <p className="mt-1 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          {total}
        </p>
      </div>

      <div className="min-w-0 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-5">
        <p className="text-xs font-medium uppercase tracking-wide text-amber-600 dark:text-amber-400">
          Pending
        </p>
        <p className="mt-1 text-2xl font-semibold text-amber-700 dark:text-amber-300">
          {pending}
        </p>
      </div>

      <div className="min-w-0 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-5">
        <p className="text-xs font-medium uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
          Completed
        </p>
        <p className="mt-1 text-2xl font-semibold text-emerald-700 dark:text-emerald-300">
          {completed}
        </p>
      </div>
    </section>
  );
}
