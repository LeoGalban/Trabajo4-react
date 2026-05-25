// =====================================================================
// TP3 - Context global de Tareas
// TP4 - Las funciones expuestas usan useCallback para mantener la misma
//       referencia entre renders (así los componentes envueltos con
//       React.memo no se re-renderizan al pedo).
// =====================================================================

import { createContext, useContext, useReducer, useEffect, useCallback } from "react";
import { tasksReducer, initialState, ACTIONS } from "./tasksReducer.js";

const API = "http://localhost:4000/api/tasks";

// 1) Creamos el contexto
const TasksContext = createContext(null);

// 2) Provider: componente que envuelve la app y entrega el estado
export function TasksProvider({ children }) {
  const [state, dispatch] = useReducer(tasksReducer, initialState);

  // ---- Cargar tareas al iniciar (useEffect) ----
  useEffect(() => {
    const fetchTasks = async () => {
      dispatch({ type: ACTIONS.SET_LOADING, payload: true });
      try {
        const res = await fetch(API);
        if (!res.ok) throw new Error("Error al cargar tareas");
        const data = await res.json();
        dispatch({ type: ACTIONS.SET_TASKS, payload: data });
      } catch (err) {
        dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
      }
    };
    fetchTasks();
  }, []);

  // ---- Acciones expuestas (con useCallback - TP4) ----

  const addTask = useCallback(async (title) => {
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, completed: false }),
      });
      if (!res.ok) throw new Error("No se pudo crear la tarea");
      const newTask = await res.json();
      dispatch({ type: ACTIONS.ADD_TASK, payload: newTask });
    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
    }
  }, []);

  const updateTask = useCallback(async (id, changes) => {
    try {
      const res = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(changes),
      });
      if (!res.ok) throw new Error("No se pudo actualizar la tarea");
      const updated = await res.json();
      dispatch({ type: ACTIONS.UPDATE_TASK, payload: updated });
    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
    }
  }, []);

  const deleteTask = useCallback(async (id) => {
    try {
      const res = await fetch(`${API}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("No se pudo eliminar la tarea");
      dispatch({ type: ACTIONS.DELETE_TASK, payload: id });
    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
    }
  }, []);

  const setFilter = useCallback((filter) => {
    dispatch({ type: ACTIONS.SET_FILTER, payload: filter });
  }, []);

  // Lo que exponemos a los componentes
  const value = {
    ...state,        // tasks, loading, error, filter
    addTask,
    updateTask,
    deleteTask,
    setFilter,
  };

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

// 3) Hook personalizado para usar el contexto de forma cómoda
export function useTasks() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error("useTasks debe usarse dentro de <TasksProvider>");
  return ctx;
}
