import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
} from "../services/taskServices.js";

const initialTaskForm = {
  title: "",
  description: "",
  status: "pending",
};

const statusMeta = {
  pending: {
    label: "Pending",
    badgeClass: "badge-warning",
    cardAccent: "border-l-amber-400",
    dotClass: "bg-amber-400",
  },
  "in-progress": {
    label: "In Progress",
    badgeClass: "badge-info",
    cardAccent: "border-l-sky-400",
    dotClass: "bg-sky-400",
  },
  completed: {
    label: "Completed",
    badgeClass: "badge-success",
    cardAccent: "border-l-emerald-400",
    dotClass: "bg-emerald-400",
  },
};

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editTaskId, setEditTaskId] = useState(null);
  const [editTask, setEditTask] = useState(initialTaskForm);
  const [newTask, setNewTask] = useState(initialTaskForm);

  useEffect(() => {
    fetchTasks();
  }, [page]);

  const fetchTasks = async () => {
    setIsLoading(true);

    try {
      const data = await getTasks({ page, limit: 5 });
      const nextTasks = data.tasks || [];
      const nextTotalPages = Math.max(data.totalPages || 1, 1);

      setTasks(nextTasks);
      setTotalPages(nextTotalPages);

      if (page > nextTotalPages) {
        setPage(nextTotalPages);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTaskChange = (event) => {
    setNewTask((currentTask) => ({
      ...currentTask,
      [event.target.name]: event.target.value,
    }));
  };

  const handleEditChange = (event) => {
    setEditTask((currentTask) => ({
      ...currentTask,
      [event.target.name]: event.target.value,
    }));
  };

  const handleCreateTask = async (event) => {
    event.preventDefault();
    if (!newTask.title.trim()) return;

    setIsSubmitting(true);

    try {
      await createTask({
        ...newTask,
        title: newTask.title.trim(),
        description: newTask.description.trim(),
      });

      setNewTask(initialTaskForm);
      await fetchTasks();
    } catch (error) {
      console.log(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    try {
      await deleteTask(id);
      await fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const startEditingTask = (task) => {
    setEditTaskId(task._id);
    setEditTask({
      title: task.title || "",
      description: task.description || "",
      status: task.status || "pending",
    });
  };

  const cancelEditingTask = () => {
    setEditTaskId(null);
    setEditTask(initialTaskForm);
  };

  const handleUpdate = async (id) => {
    if (!editTask.title.trim()) return;

    try {
      await updateTask(id, {
        ...editTask,
        title: editTask.title.trim(),
        description: editTask.description.trim(),
      });

      cancelEditingTask();
      await fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.status === "completed").length;
  const inProgressTasks = tasks.filter((task) => task.status === "in-progress").length;
  const pendingTasks = tasks.filter((task) => task.status === "pending").length;
  const completionRate = totalTasks
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;
  const todayLabel = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(20,184,166,0.18),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(251,191,36,0.22),_transparent_26%),linear-gradient(180deg,_#f8fafc_0%,_#ecfeff_48%,_#f8fafc_100%)] text-slate-900">
      <Navbar />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <section className="overflow-hidden rounded-[2rem] border border-white/60 bg-slate-950 text-white shadow-[0_25px_80px_rgba(15,23,42,0.18)]">
          <div className="grid gap-8 px-6 py-8 lg:grid-cols-[1.3fr_0.9fr] lg:px-8">
            <div className="relative">
              <div className="absolute inset-x-0 top-0 h-24 max-w-xs rounded-full bg-teal-400/20 blur-3xl" />
              <p className="relative text-sm font-medium uppercase tracking-[0.28em] text-teal-300">
                Dashboard Overview
              </p>
              <h1 className="relative mt-3 max-w-2xl text-3xl font-black leading-tight sm:text-4xl">
                Build momentum with a dashboard that keeps every task in sight.
              </h1>
              <p className="relative mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                Organize priorities, track progress, and move work forward from one
                polished workspace.
              </p>

              <div className="relative mt-6 flex flex-wrap gap-3">
                <div className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200 backdrop-blur">
                  {todayLabel}
                </div>
                <div className="rounded-full border border-teal-300/20 bg-teal-400/10 px-4 py-2 text-sm text-teal-200 backdrop-blur">
                  {completionRate}% completed on this page
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/8 p-5 backdrop-blur-sm">
                <p className="text-sm text-slate-300">Tasks on screen</p>
                <p className="mt-3 text-4xl font-black">{totalTasks}</p>
                <p className="mt-2 text-sm text-slate-400">Current page snapshot</p>
              </div>

              <div className="rounded-3xl border border-emerald-300/10 bg-emerald-400/10 p-5 backdrop-blur-sm">
                <p className="text-sm text-emerald-100">Completed</p>
                <p className="mt-3 text-4xl font-black text-white">{completedTasks}</p>
                <p className="mt-2 text-sm text-emerald-100/80">Closed out and done</p>
              </div>

              <div className="rounded-3xl border border-sky-300/10 bg-sky-400/10 p-5 backdrop-blur-sm">
                <p className="text-sm text-sky-100">In progress</p>
                <p className="mt-3 text-4xl font-black text-white">{inProgressTasks}</p>
                <p className="mt-2 text-sm text-sky-100/80">Actively moving</p>
              </div>

              <div className="rounded-3xl border border-amber-300/10 bg-amber-400/10 p-5 backdrop-blur-sm">
                <p className="text-sm text-amber-100">Pending</p>
                <p className="mt-3 text-4xl font-black text-white">{pendingTasks}</p>
                <p className="mt-2 text-sm text-amber-100/80">Waiting to be started</p>
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <section className="rounded-[1.75rem] border border-slate-200/70 bg-white/90 p-6 shadow-[0_20px_60px_rgba(148,163,184,0.18)] backdrop-blur">
            <div className="mb-5">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-600">
                New Task
              </p>
              <h2 className="mt-2 text-2xl font-black text-slate-900">
                Add work with clarity
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Give each task a strong title, a quick summary, and the right
                status before it lands in your queue.
              </p>
            </div>

            <form onSubmit={handleCreateTask} className="grid gap-4">
              <label className="grid gap-2">
                <span className="text-sm font-semibold text-slate-700">Task title</span>
                <input
                  type="text"
                  name="title"
                  placeholder="Design weekly sprint board"
                  className="input h-12 w-full rounded-2xl border-slate-200 bg-slate-50/80 text-slate-900 shadow-none focus:border-teal-400 focus:outline-none"
                  value={newTask.title}
                  onChange={handleTaskChange}
                />
              </label>

              <label className="grid gap-2">
                <span className="text-sm font-semibold text-slate-700">Description</span>
                <textarea
                  name="description"
                  rows="4"
                  placeholder="Capture the outcome, next step, or handoff details."
                  className="textarea w-full rounded-2xl border-slate-200 bg-slate-50/80 text-slate-900 shadow-none focus:border-teal-400 focus:outline-none"
                  value={newTask.description}
                  onChange={handleTaskChange}
                />
              </label>

              <label className="grid gap-2">
                <span className="text-sm font-semibold text-slate-700">Status</span>
                <select
                  name="status"
                  className="select h-12 w-full rounded-2xl border-slate-200 bg-slate-50/80 text-slate-900 shadow-none focus:border-teal-400 focus:outline-none"
                  value={newTask.status}
                  onChange={handleTaskChange}
                >
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                  <option value="in-progress">In Progress</option>
                </select>
              </label>

              <button
                className="btn h-12 rounded-2xl border-0 bg-slate-950 text-white shadow-none hover:bg-teal-600"
                disabled={isSubmitting || !newTask.title.trim()}
              >
                {isSubmitting ? "Saving..." : "Create Task"}
              </button>
            </form>
          </section>

          <section className="rounded-[1.75rem] border border-slate-200/70 bg-white/85 p-6 shadow-[0_20px_60px_rgba(148,163,184,0.18)] backdrop-blur">
            <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-600">
                  Task Board
                </p>
                <h2 className="mt-2 text-2xl font-black text-slate-900">
                  Focused worklist
                </h2>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500">
                Showing page {page} of {totalPages}
              </div>
            </div>

            {isLoading ? (
              <div className="grid gap-3">
                {[...Array(3)].map((_, index) => (
                  <div
                    key={index}
                    className="h-32 animate-pulse rounded-[1.5rem] bg-slate-100"
                  />
                ))}
              </div>
            ) : tasks.length === 0 ? (
              <div className="rounded-[1.5rem] border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-xl text-white">
                  +
                </div>
                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  No tasks on this page yet
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Start by adding a task on the left and your workspace will fill
                  up here.
                </p>
              </div>
            ) : (
              <div className="grid gap-4">
                {tasks.map((task) => {
                  const meta = statusMeta[task.status] || statusMeta.pending;

                  return (
                    <article
                      key={task._id}
                      className={`rounded-[1.5rem] border border-slate-200 border-l-4 bg-white p-5 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg ${meta.cardAccent}`}
                    >
                      {editTaskId === task._id ? (
                        <div className="grid gap-3">
                          <input
                            type="text"
                            name="title"
                            className="input h-11 rounded-2xl border-slate-200 bg-slate-50 shadow-none focus:border-teal-400 focus:outline-none"
                            value={editTask.title}
                            onChange={handleEditChange}
                          />

                          <textarea
                            name="description"
                            rows="3"
                            className="textarea rounded-2xl border-slate-200 bg-slate-50 shadow-none focus:border-teal-400 focus:outline-none"
                            value={editTask.description}
                            onChange={handleEditChange}
                          />

                          <select
                            name="status"
                            className="select h-11 rounded-2xl border-slate-200 bg-slate-50 shadow-none focus:border-teal-400 focus:outline-none"
                            value={editTask.status}
                            onChange={handleEditChange}
                          >
                            <option value="pending">Pending</option>
                            <option value="completed">Completed</option>
                            <option value="in-progress">In Progress</option>
                          </select>

                          <div className="flex flex-wrap gap-3 pt-1">
                            <button
                              className="btn rounded-2xl border-0 bg-emerald-500 text-white shadow-none hover:bg-emerald-600"
                              onClick={() => handleUpdate(task._id)}
                              disabled={!editTask.title.trim()}
                              type="button"
                            >
                              Save Changes
                            </button>
                            <button
                              className="btn rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-none hover:border-slate-300 hover:bg-slate-50"
                              onClick={cancelEditingTask}
                              type="button"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                            <div className="space-y-3">
                              <div className="flex items-center gap-3">
                                <span className={`h-3 w-3 rounded-full ${meta.dotClass}`} />
                                <h3 className="text-xl font-bold text-slate-900">
                                  {task.title}
                                </h3>
                              </div>
                              <p className="max-w-2xl text-sm leading-6 text-slate-500">
                                {task.description || "No description added yet."}
                              </p>
                            </div>

                            <span className={`badge border-0 ${meta.badgeClass}`}>
                              {meta.label}
                            </span>
                          </div>

                          <div className="mt-5 flex flex-wrap gap-3">
                            <button
                              className="btn rounded-2xl border-0 bg-amber-400 text-slate-950 shadow-none hover:bg-amber-300"
                              onClick={() => startEditingTask(task)}
                            >
                              Edit Task
                            </button>

                            <button
                              className="btn rounded-2xl border-0 bg-rose-500 text-white shadow-none hover:bg-rose-600"
                              onClick={() => handleDelete(task._id)}
                            >
                              Delete
                            </button>
                          </div>
                        </>
                      )}
                    </article>
                  );
                })}
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate-500">
                Move through pages to manage older tasks without losing focus.
              </p>

              <div className="flex items-center gap-3">
                <button
                  className="btn rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-none hover:border-slate-300 hover:bg-slate-50"
                  onClick={() => setPage(page - 1)}
                  disabled={page === 1}
                >
                  Prev
                </button>

                <div className="rounded-2xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white">
                  Page {page}
                </div>

                <button
                  className="btn rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-none hover:border-slate-300 hover:bg-slate-50"
                  onClick={() => setPage(page + 1)}
                  disabled={page === totalPages}
                >
                  Next
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
