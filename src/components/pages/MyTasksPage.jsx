import React, { useEffect, useState } from 'react';
import { completeTask, getMyTasks } from '../../services/accessApi.js';

export default function MyTasksPage() {
  const [tasks, setTasks] = useState(null);
  const [pending, setPending] = useState(null);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    getMyTasks(controller.signal).then(({ tasks }) => {
      if (!controller.signal.aborted) setTasks(tasks);
    }).catch((failure) => { if (!controller.signal.aborted) setError(failure.message); });
    return () => controller.abort();
  }, [attempt]);

  async function toggle(task) {
    setPending(task.id);
    setError('');
    try {
      await completeTask(task.id, !task.completedAt);
      setTasks((items) => items.map((item) => item.id === task.id
        ? { ...item, completedAt: task.completedAt ? null : new Date().toISOString() } : item));
    } catch (failure) {
      setError(failure.message);
    } finally {
      setPending(null);
    }
  }

  return (
    <section className="mx-auto max-w-4xl space-y-4 px-4 py-6" aria-busy={tasks === null && !error}>
      <h1 className="font-display text-2xl font-bold">My tasks</h1>
      {error && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{error} <button type="button" className="underline" onClick={() => { setError(''); setAttempt((value) => value + 1); }}>Refresh</button></p>}
      {tasks?.length === 0 && <p className="text-sm text-slate-500">No tasks assigned to you yet.</p>}
      {tasks?.length > 0 && <ul className="space-y-3">{tasks.map((task) => (
        <li key={task.id} className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
          <div className="min-w-0 flex-1">
            <h2 className="break-words font-semibold">{task.title}</h2>
            {task.description && <p className="mt-1 whitespace-pre-wrap break-words text-sm text-slate-600 dark:text-slate-300">{task.description}</p>}
          </div>
          <button type="button" disabled={pending !== null} onClick={() => toggle(task)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold disabled:opacity-50 dark:border-slate-700">
            {task.completedAt ? 'Reopen task' : 'Mark complete'}
          </button>
        </li>
      ))}</ul>}
    </section>
  );
}
