function Perfil({ nombre, edad, ciudad }) {
  return (
    <div>
      <h2>Perfil</h2>
      <p>Nombre: {nombre}</p>
      <p>Edad: {edad}</p>
      <p>Ciudad: {ciudad ? ciudad : "Ciudad no registrada"}</p>
    </div>
  );
}

export default Perfil;
