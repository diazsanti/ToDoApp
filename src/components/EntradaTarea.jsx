import React, { useState } from 'react';

function EntradaTarea({ alAgregar }) {
  const [valorInput, setValorInput] = useState('');

  const enviarFormulario = (e) => {
    e.preventDefault();
    if (valorInput.trim() === '') return;

    alAgregar(valorInput); 
    setValorInput('');    
  };

  return (
    <form onSubmit={enviarFormulario} className="todo-form">
      <input 
        className="todo-input"
        type="text" 
        value={valorInput} 
        onChange={(e) => setValorInput(e.target.value)} 
        placeholder="¿Qué hay que hacer?"
      />
      <button type="submit" className="add-btn">Agregar</button>
    </form>
  );
}

export default EntradaTarea;