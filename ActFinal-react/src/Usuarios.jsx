function Users() {

  const users = [
    { id: 1, name: "Juan Pérez", email: "juan@email.com" },
    { id: 2, name: "Ana Gómez", email: "ana@email.com" },
    { id: 3, name: "Carlos Ruiz", email: "carlos@email.com" }
  ];

  return (
    <div className="table-container">

      <h2>Tabla de Usuarios</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Correo</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}

export default Users;