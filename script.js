const formulario = document.getElementById("loginForm");

formulario.addEventListener("submit", function(event) {
  event.preventDefault();

  const usuario = document.getElementById("usuario").value;
  const contrasena = document.getElementById("contrasena").value;
  const mensaje = document.getElementById("mensaje");

  if (usuario === "admin" && contrasena === "admin") {
    window.location.href = "admin.html";
  } else if (usuario === "user" && contrasena === "user") {
    window.location.href = "user.html";
  } else {
    mensaje.textContent = "Usuario o contraseña incorrectos.";
  }
});
