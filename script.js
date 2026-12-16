// Productos del menú (precios de ejemplo en bolivianos)
const productos = [
  { nombre: "Café americano", precio: 10 },
  { nombre: "Café con leche", precio: 12 },
  { nombre: "Capuchino", precio: 15 },
  { nombre: "Chocolate caliente", precio: 14 },
  { nombre: "Jugo de naranja", precio: 12 },
  { nombre: "Café helado", precio: 18 },
  { nombre: "Cuñapé", precio: 6 },
  { nombre: "Empanada de queso", precio: 8 }
];

const lista = document.getElementById("lista");
const vacio = document.getElementById("vacio");

// Quita tildes para que "cafe" encuentre "Café"
const limpiar = texto => texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

// Función 1: mostrar y filtrar el menú
function mostrar(filtro) {
  const encontrados = productos.filter(p => limpiar(p.nombre).includes(limpiar(filtro.trim())));
  lista.innerHTML = encontrados
    .map(p => `<li class="col-md-6"><div class="producto"><span>${p.nombre}</span><strong>Bs ${p.precio}</strong></div></li>`)
    .join("");
  vacio.classList.toggle("d-none", encontrados.length > 0);
}

document.getElementById("buscador").addEventListener("input", e => mostrar(e.target.value));
mostrar("");

// Función 2: validar la reserva
const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");

function marcar(campo, esValido) {
  campo.classList.toggle("is-invalid", !esValido);
  campo.classList.toggle("is-valid", esValido);
  return esValido;
}

formulario.addEventListener("submit", e => {
  e.preventDefault();
  const { nombre, telefono, fecha, personas } = formulario.elements;
  const ahora = new Date();
  const hoy = new Date(ahora - ahora.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const cantidad = Number(personas.value);

  const resultados = [
    marcar(nombre, nombre.value.trim().length >= 3),
    marcar(telefono, /^[67]\d{7}$/.test(telefono.value.trim())),
    marcar(fecha, fecha.value >= hoy),
    marcar(personas, Number.isInteger(cantidad) && cantidad >= 1 && cantidad <= 10)
  ];

  const correcto = resultados.every(Boolean);
  mensaje.classList.toggle("d-none", !correcto);
  if (correcto) {
    mensaje.textContent = `Datos correctos, ${nombre.value.trim()}. Reserva de prueba para ${cantidad} persona(s) el ${fecha.value}.`;
    formulario.reset();
    formulario.querySelectorAll(".is-valid").forEach(c => c.classList.remove("is-valid"));
  }
});
