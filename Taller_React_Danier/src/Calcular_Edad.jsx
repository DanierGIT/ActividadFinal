function CalcularEdad() {

  let calcularEdad = (anioNacimiento) => {
    let anioActual = new Date().getFullYear();
    return anioActual - anioNacimiento;
  };

  return (
    <div>
      <h2>Calcular Edad</h2>
      <p>Edad 1: {calcularEdad(2000)}</p>
      <p>Edad 2: {calcularEdad(1995)}</p>
      <p>Edad 3: {calcularEdad(2010)}</p>
    </div>
  );
}

export default CalcularEdad;