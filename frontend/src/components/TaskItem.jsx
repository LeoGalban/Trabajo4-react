// =====================================================================
// TP4 - React.memo
// Envolvemos el componente con memo para que NO se vuelva a renderizar
// si sus props no cambiaron. Como las funciones del contexto usan
// useCallback, mantienen la misma referencia entre renders, así que
// memo realmente sirve.
// =====================================================================

import { memo } from "react";

function TaskItem({ task, onToggle, onDelete }) {
  // Pequeño "log" para que veas en la consola cuándo se renderiza.
  // Si abrís la consola del navegador vas a notar que solo se imprime
  // cuando esa tarea concreta cambió. Eso es gracias a memo + useCallback.
  console.log("🔄 Render TaskItem:", task.id);

  return (
    <li className={task.completed ? "done" : ""}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task)}
      />
      <span>{task.title}</span>
      <button className="danger" onClick={() => onDelete(task.id)}>
        Eliminar
      </button>
    </li>
  );
}

export default memo(TaskItem);
