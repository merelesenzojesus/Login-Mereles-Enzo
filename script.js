var usuarios = [
  { nombre: "lucas", contrasena: "1111", tipo: "user" },
  { nombre: "martina", contrasena: "2222", tipo: "user" },
  { nombre: "sofia", contrasena: "3333", tipo: "user" },
  { nombre: "diego", contrasena: "4444", tipo: "user" },
  { nombre: "camila", contrasena: "5555", tipo: "admin" }
];

var formulario = document.getElementById("loginForm");

formulario.addEventListener("submit", function(event) {
  event.preventDefault();

  var usuario = document.getElementById("usuario").value;
  var contrasena = document.getElementById("contrasena").value;
  var mensaje = document.getElementById("mensaje");

  var encontrado = null;

  usuarios.forEach(function(u) {
    if (u.nombre == usuario && u.contrasena == contrasena) {
      encontrado = u;
    }
  });

  if (encontrado != null) {
    if (encontrado.tipo == "admin") {
      window.location.href = "admin.html";
    } else {
      window.location.href = "user.html";
    }
  } else {
    mensaje.textContent = "Usuario o contraseña incorrectos.";
  }
});