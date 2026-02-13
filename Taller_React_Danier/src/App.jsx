import Info_personal from "./Info_Personal"
import CalcularEdad from "./Calcular_Edad"
import MensajeEstado from "./Mensaje"
import Productos from "./Productos"
import SaludoUsuario from "./Saludo_Usuario"
import Perfil from "./Perfil"
import Login from "./Login"
import Notificaciones from "./Notificaciones"
import TarjetaUsuario from "./Tarjeta_Usuario"

function App() {
  

  return (
     <div>
     <Info_personal></Info_personal>
     <CalcularEdad></CalcularEdad>
     <MensajeEstado></MensajeEstado>
     <Productos></Productos>
     <SaludoUsuario nombre="Danier" apellido=""></SaludoUsuario>
     <Perfil></Perfil>
     <Login></Login>
     <Notificaciones></Notificaciones>
     <TarjetaUsuario></TarjetaUsuario>

     </div>
  )
}

export default App
