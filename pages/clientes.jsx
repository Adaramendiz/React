import React, { useState } from "react";
import ClienteForm from "../components/ClienteForm";
import ClienteList from "../components/ClienteList";

/*
Página principal del módulo de clientes.
Aquí se integran los componentes de formulario y lista.
*/

function Clientes() {

  // Estado que almacena todos los clientes registrados
  const [clientes, setClientes] = useState([]);

  // Función para agregar nuevos clientes
  const agregarCliente = (cliente) => {
    setClientes([...clientes, cliente]);
  };

  return (
    <div>
      <h1>Módulo de Gestión de Clientes</h1>

      <ClienteForm agregarCliente={agregarCliente} />

      <ClienteList clientes={clientes} />
    </div>
  );
}

export default Clientes;