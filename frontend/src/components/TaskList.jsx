// =====================================================================
// TP4 - useMemo
// El filtrado de la lista puede ser costoso si hay muchas tareas.
// Con useMemo lo recalculamos SOLO cuando cambian las dependencias.
// =====================================================================

import { useMemo, useState, useEffect, useCallback } from "react";
import { useTasks } from "../context/TasksContext.jsx";
import TaskItem from "./TaskItem.jsx";

export default function TaskList() {
  const { tasks, filter, updateTask, deleteTask } = useTasks();

  // Leemos la búsqueda compartida por TaskFilter (ver comentario allí).
  const [search, setSearch] = useState("");
  useEffect(() => {
    const handler = () => setSearch(window.__search || "");
    window.addEventListener("search-change", handler);
    return () => window.removeEventListener("search-change", handler);
  }, []);

  // 🔹 useMemo: solo recalcula la lista filtrada si cambia algo relevante.
  const visibleTasks = useMemo(() => {
    console.log("🧮 Recalculando lista filtrada");
    return tasks
      .filter((t) => {
        if (filter === "pending") return !t.completed;
        if (filter === "done") return t.completed;
        return true;
      })
      .filter((t) => t.title.toLowerCase().includes(search.toLowerCase()));
  }, [tasks, filter, search]);

  // 🔹 useMemo: conteo de pendientes
  const pendingCount = useMemo(
    () => tasks.filter((t) => !t.completed).length,
    [tasks]
  );

  // 🔹 useCallback: manejadores estables que pasamos a TaskItem (memo).
  const handleToggle = useCallback(
    (task) => updateTask(task.id, { completed: !task.completed }),
    [updateTask]
  );

  const handleDelete = useCallback((id) => deleteTask(id), [deleteTask]);

  if (visibleTasks.length === 0) {
    return <p className="muted">No hay tareas para mostrar.</p>;
  }

  return (
    <>
      <p className="muted">Pendientes: {pendingCount}</p>
      <ul>
        {visibleTasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </ul>
    </>
  );
}
