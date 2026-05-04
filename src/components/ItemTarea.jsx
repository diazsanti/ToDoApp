import React from 'react';

function ItemTarea({ datos, alAlternar, alEliminar }) {
  return (
    <li className="todo-item">
      <div className="todo-item-left">
        <input 
          type="checkbox" 
          className="todo-checkbox"
          checked={datos.completada} 
          onChange={() => alAlternar(datos.id)}
        />
        <span className={`todo-text ${datos.completada ? 'completed' : ''}`}>
          {datos.texto}
        </span>
      </div>
      
      <button className="delete-btn" onClick={() => alEliminar(datos.id)}>
        ✕
      </button>
    </li>
  );
}

export default ItemTarea;