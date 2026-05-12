let contactos = [];

function agregarContacto() {
  const nombre   = document.getElementById("nombre").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const correo   = document.getElementById("correo").value.trim();
  const mensaje  = document.getElementById("mensaje");

  // Validaciones
  if (!nombre || !telefono || !correo) {
    mensaje.textContent = "Por favor, completa todos los campos.";
    mensaje.className = "mensaje-error";
    return;
  }

  if (!correo.includes("@")) {
    mensaje.textContent = "El correo electrónico no es válido.";
    mensaje.className = "mensaje-error";
    return;
  }

  // Crear contacto
  const nuevoContacto = { nombre, telefono, correo };
  contactos.push(nuevoContacto);

  mensaje.textContent = `Contacto "${nombre}" agregado correctamente.`;
  mensaje.className = "mensaje-exito";

  // Limpiar campos
  document.getElementById("nombre").value   = "";
  document.getElementById("telefono").value = "";
  document.getElementById("correo").value   = "";

  mostrarContactos();
}