import React from "react";

/*
Este componente muestra la lista de clientes registrados
dentro del sistema.
*/

function ClienteList({ clientes }) {
  return (
    <div>
      <h2>Lista de Clientes</h2>

      <ul>
        {clientes.map((cliente, index) => (
          <li key={index}>
            {cliente.nombre} - {cliente.telefono} - {cliente.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ClienteList;