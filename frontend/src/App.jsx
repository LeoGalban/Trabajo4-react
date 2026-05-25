// Componente principal. Solo arma la pantalla y muestra
// los componentes hijos. El estado global vive en el Context.

import TaskForm from "./components/TaskForm.jsx";
import TaskFilter from "./components/TaskFilter.jsx";
import TaskList from "./components/TaskList.jsx";
import { useTasks } from "./context/TasksContext.jsx";

export default function App() {
  const { loading, error } = useTasks();

  return (
    <div className="container">
      <h1>📋 Mis Tareas</h1>
      <p className="muted">
        Fullstack: React + Express. Context + useReducer + memo/useMemo/useCallback.
      </p>

      <TaskForm />
      <TaskFilter />

      {loading && <p>Cargando…</p>}
      {error && <p className="error">{error}</p>}

      <TaskList />
    </div>
  );
}
