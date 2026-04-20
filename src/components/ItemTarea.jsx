import React from 'react';

function ItemTarea({ datos, alAlternar, alEliminar }) {
 
  const estiloTexto = {
    textDecoration: datos.completada ? 'line-through' : 'none'
  };

  return (
    <li style={{ margin: '10px 0' }}>
      <span style={estiloTexto}>{datos.texto}</span>
      
      <button onClick={() => alAlternar(datos.id)}>
        {datos.completada ? 'Desmarcar' : 'Completar'}
      </button>

      <button onClick={() => alEliminar(datos.id)} style={{ color: 'red' }}>
        Eliminar
      </button>
    </li>
  );
}

export default ItemTarea;