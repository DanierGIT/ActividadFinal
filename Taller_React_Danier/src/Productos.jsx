function Productos() {

  let productos = [
    { id: 1, nombre: "Laptop", precio: 2000, stock: 5 },
    { id: 2, nombre: "Mouse", precio: 50, stock: 0 },
    { id: 3, nombre: "Teclado", precio: 100, stock: 3 }
  ];

  return (
    <div>
      <h2>Productos del punto 4 y 5</h2>

      {productos.map((producto) => (
        <div>
          <h3>{producto.nombre}</h3>
          <p>Precio: ${producto.precio}</p>
          <p>{producto.stock > 0 ? "Disponible" : "Agotado"}</p>
        </div>
      ))}

    </div>
  );
}

export default Productos;