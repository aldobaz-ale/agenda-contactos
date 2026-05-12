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
function mostrarContactos() {
  const contenedor = document.getElementById("lista-contactos");

  if (contactos.length === 0) {
    contenedor.innerHTML = `
      <div class="sin-contactos">
        <p>No hay contactos registrados aún.</p>
      </div>`;
    return;
  }

  let html = `<h2>Contactos (${contactos.length})</h2>`;

  contactos.forEach((c, index) => {
    html += `
      <div class="tarjeta" id="tarjeta-${index}">
        <div class="tarjeta-info">
          <p class="nombre-contacto">${c.nombre}</p>
          <p>📞 ${c.telefono}</p>
          <p>✉️ ${c.correo}</p>
        </div>
        <button class="btn-eliminar" onclick="eliminarContacto(${index})">
          Eliminar
        </button>
      </div>`;
  });

  contenedor.innerHTML = html;
}
function eliminarContacto(index) {
  const nombre = contactos[index].nombre;
  contactos.splice(index, 1);

  const mensaje = document.getElementById("mensaje");
  mensaje.textContent = `Contacto "${nombre}" eliminado.`;
  mensaje.className = "mensaje-error";

  mostrarContactos();
}