// Formulario de creación de tareas.
// Usa useState para el input controlado y llama a addTask del contexto.

import { useState } from "react";
import { useTasks } from "../context/TasksContext.jsx";

export default function TaskForm() {
  const [title, setTitle] = useState("");
  const { addTask } = useTasks();

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = title.trim();
    if (!value) return;       // no permitimos tareas vacías
    addTask(value);
    setTitle("");             // limpiamos el input
  };

  return (
    <form className="row" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Escribe una nueva tarea…"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button type="submit">Agregar</button>
    </form>
  );
}
