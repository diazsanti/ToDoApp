import React from 'react';
import ItemTarea from './ItemTarea';

function ListaTareas({ listado, alAlternar, alEliminar }) {
  return (
    <ul>
      {listado.map((tarea) => (
        <ItemTarea 
          key={tarea.id} 
          datos={tarea} 
          alAlternar={alAlternar} 
          alEliminar={alEliminar}
        />
      ))}
    </ul>
  );
}

export default ListaTareas;