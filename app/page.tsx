"use client";

import { useState } from "react";
import type { Task } from "@/types/task";
import { TaskFilter, type TaskFilterOption } from "@/components/TaskFilter";
import { TaskForm, type TaskFormInput } from "@/components/TaskForm";
import { TaskList } from "@/components/TaskList";
import { TaskStats } from "@/components/TaskStats";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeFilter, setActiveFilter] = useState<TaskFilterOption>("All");
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const totalCount = tasks.length;
  const pendingCount = tasks.filter((task) => task.status === "Pending").length;
  const completedCount = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const filteredTasks = tasks.filter(
    (task) => activeFilter === "All" || task.status === activeFilter
  );

  function handleFilterChange(filter: TaskFilterOption) {
    setActiveFilter(filter);
  }

  function handleAddTask(taskData: TaskFormInput) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: taskData.title,
      description: taskData.description,
      priority: taskData.priority,
      status: "Pending",
      dueDate: taskData.dueDate,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
  }

  function handleStartEdit(task: Task) {
    setEditingTask(task);
  }

  function handleUpdateTask(updatedData: TaskFormInput) {
    if (!editingTask) return;

    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === editingTask.id
          ? {
              ...task,
              title: updatedData.title,
              description: updatedData.description,
              priority: updatedData.priority,
              dueDate: updatedData.dueDate,
            }
          : task
      )
    );
    setEditingTask(null);
  }

  function handleCancelEdit() {
    setEditingTask(null);
  }

  function handleToggleStatus(id: string) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === "Pending" ? "Completed" : "Pending",
            }
          : task
      )
    );
  }

  function handleDeleteTask(id: string) {
    const targetTask = tasks.find((task) => task.id === id);
    const label = targetTask ? `"${targetTask.title}"` : "this task";

    if (!window.confirm(`Are you sure you want to delete ${label}?`)) {
      return;
    }

    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));

    if (editingTask?.id === id) {
      setEditingTask(null);
    }
  }

  return (
    <div className="flex-1 overflow-x-hidden bg-zinc-50 px-4 py-6 font-sans dark:bg-black sm:px-6 sm:py-10">
      <main className="mx-auto w-full max-w-4xl min-w-0 space-y-6">
        <header className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl">
            Smart Task Manager
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Organize and track employees&apos; daily activities in one place.
          </p>
        </header>

        <TaskStats
          total={totalCount}
          pending={pendingCount}
          completed={completedCount}
        />

        <TaskForm
          key={editingTask?.id ?? "new"}
          onAddTask={handleAddTask}
          onUpdateTask={handleUpdateTask}
          onCancelEdit={handleCancelEdit}
          editingTask={editingTask}
        />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Employee Tasks
          </h2>
          <TaskFilter
            activeFilter={activeFilter}
            onFilterChange={handleFilterChange}
          />
        </div>

        <TaskList
          tasks={filteredTasks}
          totalTasks={totalCount}
          activeFilter={activeFilter}
          onEditTask={handleStartEdit}
          onDeleteTask={handleDeleteTask}
          onToggleStatus={handleToggleStatus}
        />
      </main>
    </div>
  );
}
