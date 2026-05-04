import React, { useState, useEffect } from 'react';
import EntradaTarea from './EntradaTarea';
import ListaTareas from './ListaTareas';
import "./App.css";

function App() {
  const [tareas, setTareas] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
      .then(response => response.json())
      .then(data => {
        const tareasAPI = data.map(todo => ({
          id: todo.id,
          texto: todo.title, 
          completada: todo.completed 
        }));
        setTareas(tareasAPI);
        setCargando(false);
      })
      .catch(error => {
        console.error("Error cargando tareas:", error);
        setCargando(false);
      });
  }, []);

  const agregarTarea = (textoDeLaTarea) => {
    const nuevaTarea = {
      id: crypto.randomUUID(),
      texto: textoDeLaTarea,
      completada: false,
    };
    setTareas([nuevaTarea, ...tareas]);
  };

  const alternarEstado = (id) => {
    const tareasActualizadas = tareas.map(tarea => 
      tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
    );
    setTareas(tareasActualizadas);
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter(tarea => tarea.id !== id));
  };

  const total = tareas.length;
  const completadas = tareas.filter(t => t.completada).length;

  return (
    <div className="app-container">
      <div className="todo-card">
        <h1 className="app-title">Mis Tareas</h1>
        <p className="app-subtitle">{completadas} de {total} completadas</p>
        
        <EntradaTarea alAgregar={agregarTarea} />
        
        {cargando ? (
          <p className="loading-text">Cargando...</p>
        ) : (
          <ListaTareas listado={tareas} alAlternar={alternarEstado} alEliminar={eliminarTarea} />
        )}
      </div>
    </div>
  );
}

export default App;