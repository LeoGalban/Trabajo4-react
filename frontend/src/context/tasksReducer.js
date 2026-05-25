// =====================================================================
// TP3 - Reducer
// El reducer es una función pura: recibe (estado, acción) y devuelve
// un NUEVO estado. Nunca modificamos el estado original.
// =====================================================================

// Estado inicial de la app
export const initialState = {
  tasks: [],         // lista de tareas que viene del backend
  loading: false,    // estamos cargando datos?
  error: null,       // mensaje de error (si hay)
  filter: "all",     // filtro: "all" | "pending" | "done"
};

// Tipos de acciones (constantes para evitar errores de tipeo)
export const ACTIONS = {
  SET_LOADING: "SET_LOADING",
  SET_ERROR:   "SET_ERROR",
  SET_TASKS:   "SET_TASKS",
  ADD_TASK:    "ADD_TASK",
  UPDATE_TASK: "UPDATE_TASK",
  DELETE_TASK: "DELETE_TASK",
  SET_FILTER:  "SET_FILTER",
};

// El reducer: decide cómo cambia el estado según el tipo de acción.
export function tasksReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_LOADING:
      return { ...state, loading: action.payload, error: null };

    case ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, loading: false };

    case ACTIONS.SET_TASKS:
      return { ...state, tasks: action.payload, loading: false };

    case ACTIONS.ADD_TASK:
      // Agregamos la tarea nueva al final del array
      return { ...state, tasks: [...state.tasks, action.payload] };

    case ACTIONS.UPDATE_TASK:
      // Reemplazamos la tarea con el mismo id por la versión nueva
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };

    case ACTIONS.DELETE_TASK:
      // Filtramos sacando la tarea con ese id
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.payload),
      };

    case ACTIONS.SET_FILTER:
      return { ...state, filter: action.payload };

    default:
      return state;
  }
}
