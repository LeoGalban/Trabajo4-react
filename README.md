# 📋 To-Do List Fullstack (TP2 + TP3 + TP4)

Aplicación fullstack de gestión de tareas hecha con:

- **Backend**: Node.js + Express (API REST)
- **Frontend**: React + Vite, con Context API + useReducer y optimizaciones con `memo`, `useMemo` y `useCallback`.

---

## 📁 Estructura

```
todo-app/
├── backend/      # API REST en Node + Express  (TP2)
└── frontend/     # React con Context+Reducer   (TP3) y optimizaciones (TP4)
```

---

## ▶️ Cómo ejecutar

Necesitás tener instalado **Node.js 18+**.

### 1) Backend

```bash
cd backend
npm install
npm run dev
```

El servidor levanta en: `http://localhost:4000`

### 2) Frontend (en OTRA terminal)

```bash
cd frontend
npm install
npm run dev
```

La app abre en: `http://localhost:5173`

---

## 🔌 Endpoints del backend

| Método | Ruta              | Descripción              |
| ------ | ----------------- | ------------------------ |
| GET    | `/api/tasks`      | Lista todas las tareas   |
| GET    | `/api/tasks/:id`  | Obtiene una tarea por ID |
| POST   | `/api/tasks`      | Crea una tarea           |
| PUT    | `/api/tasks/:id`  | Actualiza una tarea      |
| DELETE | `/api/tasks/:id`  | Elimina una tarea        |

Body de ejemplo para `POST` / `PUT`:

```json
{ "title": "Estudiar React", "completed": false }
```

---

## 🧠 TP3 — Context + useReducer

- `frontend/src/context/TasksContext.jsx` define el contexto global.
- `frontend/src/context/tasksReducer.js` contiene el reducer con las acciones:
  - `SET_TASKS`, `ADD_TASK`, `UPDATE_TASK`, `DELETE_TASK`, `SET_LOADING`, `SET_ERROR`, `SET_FILTER`.
- `<TasksProvider>` envuelve la app en `main.jsx`.
- Cualquier componente accede al estado con `useTasks()`.

## ⚡ TP4 — memo, useMemo, useCallback

- `TaskItem` está envuelto con `React.memo` para no re-renderizar si su tarea no cambió.
- En `TasksContext`, las funciones (`addTask`, `updateTask`, etc.) usan `useCallback` para mantener la misma referencia entre renders.
- En `TaskList`, el filtrado y los conteos usan `useMemo` para no recalcular en cada render.

---

## 📝 Notas

- No se incluye `node_modules` (instalalo con `npm install`).
- La base de datos es en memoria (un array). Si reiniciás el backend, se borran los datos. Es a propósito para mantener el TP simple.
