import React, { useState } from "react";

/*
Componente encargado de registrar nuevos clientes.
Utiliza el hook useState para manejar los datos del formulario.
*/

function ClienteForm({ agregarCliente }) {

  // Estado para almacenar la información del cliente
  const [cliente, setCliente] = useState({
    nombre: "",
    telefono: "",
    email: ""
  });

  // Maneja los cambios en los campos del formulario
  const handleChange = (e) => {
    const { name, value } = e.target;

    setCliente({
      ...cliente,
      [name]: value
    });
  };

  // Maneja el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();

    agregarCliente(cliente);

    // Limpiar formulario
    setCliente({
      nombre: "",
      telefono: "",
      email: ""
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Registrar Cliente</h2>

      <input
        type="text"
        name="nombre"
        placeholder="Nombre del cliente"
        value={cliente.nombre}
        onChange={handleChange}
      />

      <input
        type="text"
        name="telefono"
        placeholder="Teléfono"
        value={cliente.telefono}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Correo electrónico"
        value={cliente.email}
        onChange={handleChange}
      />

      <button type="submit">Guardar</button>
    </form>
  );
}

export default ClienteForm;