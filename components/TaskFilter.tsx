export type TaskFilterOption = "All" | "Pending" | "Completed";

interface TaskFilterProps {
  activeFilter: TaskFilterOption;
  onFilterChange: (filter: TaskFilterOption) => void;
}

const FILTER_OPTIONS: TaskFilterOption[] = ["All", "Pending", "Completed"];

export function TaskFilter({ activeFilter, onFilterChange }: TaskFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter tasks by status"
      className="grid w-full grid-cols-3 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center"
    >
      {FILTER_OPTIONS.map((option) => {
        const isActive = option === activeFilter;

        return (
          <button
            key={option}
            type="button"
            aria-pressed={isActive}
            onClick={() => onFilterChange(option)}
            className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-center text-sm font-medium transition-colors sm:px-3.5 ${
              isActive
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                : "border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
