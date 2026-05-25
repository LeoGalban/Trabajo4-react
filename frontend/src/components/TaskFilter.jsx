// Filtro + búsqueda.
// El filtro (all/pending/done) está en el contexto global.
// La búsqueda por texto la manejamos local y se la pasamos a TaskList por props.

import { useState } from "react";
import { useTasks } from "../context/TasksContext.jsx";

export default function TaskFilter() {
  const { filter, setFilter } = useTasks();
  const [search, setSearch] = useState("");

  return (
    <div className="row">
      <input
        type="text"
        placeholder="Buscar…"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          // Guardamos la búsqueda en window para que TaskList la lea.
          // (Para mantener el ejemplo simple. En apps más grandes
          // lo pondrías también en el contexto.)
          window.__search = e.target.value;
          window.dispatchEvent(new Event("search-change"));
        }}
      />
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="all">Todas</option>
        <option value="pending">Pendientes</option>
        <option value="done">Completadas</option>
      </select>
    </div>
  );
}
