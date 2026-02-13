function Login() {

  let logueado = true;
  let rol = "admin";

  return (
    <div>
      <h2>Login</h2>

      <p>
        {!logueado
          ? "Inicie sesión"
          : rol === "admin"
          ? "Panel Admin"
          : "Panel Usuario"}
      </p>

    </div>
  );
}

export default Login