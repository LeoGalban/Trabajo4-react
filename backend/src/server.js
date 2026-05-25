// =====================================================================
// Backend - API REST de Tareas (TP2)
// Tecnologías: Node.js + Express
// =====================================================================

import express from "express";
import cors from "cors";

const app = express();
const PORT = 4000;

// --- Middlewares ---
// CORS: permite que el frontend (otra dirección) llame a esta API.
app.use(cors());
// Permite leer JSON del body de las peticiones (POST / PUT).
app.use(express.json());

// =====================================================================
// "Base de datos" en memoria.
// Es un array de tareas. Se pierde al reiniciar el servidor.
// Cada tarea: { id: number, title: string, completed: boolean }
// =====================================================================
let tasks = [
  { id: 1, title: "Aprender Node.js", completed: true },
  { id: 2, title: "Aprender React", completed: false },
  { id: 3, title: "Terminar el TP", completed: false },
];

// Generador simple de IDs únicos
let nextId = 4;

// =====================================================================
// RUTAS
// =====================================================================

// GET /api/tasks  ->  Lista todas las tareas
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

// GET /api/tasks/:id  ->  Obtiene una tarea por ID
app.get("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ error: "Tarea no encontrada" });
  }
  res.json(task);
});

// POST /api/tasks  ->  Crea una nueva tarea
app.post("/api/tasks", (req, res) => {
  const { title, completed } = req.body;

  // Validación de campos obligatorios
  if (!title || typeof title !== "string" || title.trim() === "") {
    return res
      .status(400)
      .json({ error: "El campo 'title' es obligatorio y debe ser texto." });
  }

  const newTask = {
    id: nextId++,
    title: title.trim(),
    completed: Boolean(completed), // si no viene, queda false
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// PUT /api/tasks/:id  ->  Actualiza una tarea existente
app.put("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Tarea no encontrada" });
  }

  const { title, completed } = req.body;

  // Validamos que al menos uno de los campos venga bien
  if (title !== undefined && (typeof title !== "string" || title.trim() === "")) {
    return res.status(400).json({ error: "El 'title' debe ser texto no vacío." });
  }

  // Mezclamos lo viejo con lo nuevo
  tasks[index] = {
    ...tasks[index],
    ...(title !== undefined && { title: title.trim() }),
    ...(completed !== undefined && { completed: Boolean(completed) }),
  };

  res.json(tasks[index]);
});

// DELETE /api/tasks/:id  ->  Elimina una tarea
app.delete("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Tarea no encontrada" });
  }

  const [deleted] = tasks.splice(index, 1);
  res.json(deleted);
});

// =====================================================================
// Arranque del servidor
// =====================================================================
app.listen(PORT, () => {
  console.log(`✅ Backend escuchando en http://localhost:${PORT}`);
});
