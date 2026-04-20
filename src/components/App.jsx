import React, { useState } from 'react';
import EntradaTarea from './EntradaTarea';
import ListaTareas from './ListaTareas';

function App() {
  
  const [tareas, setTareas] = useState([]);

  
  const agregarTarea = (textoDeLaTarea) => {
    const nuevaTarea = {
      id: crypto.randomUUID(),
      texto: textoDeLaTarea,
      completada: false,
    };
    
    setTareas([...tareas, nuevaTarea]);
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
    <div style={{ padding: '20px' }}>
      <h1>Mis Tareas</h1>
      <p>Progreso: {completadas} de {total} realizadas</p>

      <EntradaTarea alAgregar={agregarTarea} />
      
      <ListaTareas 
        listado={tareas} 
        alAlternar={alternarEstado} 
        alEliminar={eliminarTarea} 
      />
    </div>
  );
}

export default App;