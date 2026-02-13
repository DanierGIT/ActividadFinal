
function TarjetaUsuario({ id, nombre, edad, activo }) {

  let puedeVerDetalle = activo && edad >= 18;

  return (
    <div>
      <p>id: {id || "1061"}</p>
      <p>Nombre: {nombre || "Nombre no registrado"}</p>
      <p>Edad: {edad}</p>
      <p>Activo: {activo ? "Sí" : "No"}</p>

      {puedeVerDetalle && <button>Ver detalle</button>}
    </div>
  );
}

export default TarjetaUsuario;
