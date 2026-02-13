function Info_personal() {
  const nombre = "Danier";
  const ciudad = "Popayan";
  const anio = "2026";

  return (
     <div>
       <h2>Mi informacion</h2>
       <p>{`Hola, soy ${nombre} de ${ciudad} y estoy en ${anio}`}</p>
     </div>
  )
}

export default Info_personal