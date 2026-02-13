function MensajeEstado (){
   let MensajeEstado = (activo) => {
    if (activo) {
        return <span>Activo</span>;
    } else {
        return <span>Inactivo</span>;
    }
   };

   return (
    <div>
      <h2>Mensaje Estado</h2>
      <p>Estado: {MensajeEstado(true)}</p>
    </div>
   );
}
export default MensajeEstado