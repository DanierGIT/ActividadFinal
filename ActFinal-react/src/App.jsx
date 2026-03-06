import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Registro from "./Registro";
import Usuarios from "./Usuarios";
import Navbar from "./Navbar";
import "./styles.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar></Navbar>
      <Routes>
        <Route path="/" element={<Login />}></Route>
        <Route path="/register" element={<Registro />}></Route>
        <Route path="/users" element={<Usuarios />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;