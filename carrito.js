let carrito = [];

function agregarAlCarrito(nombre, precio) {
  let encontrado = carrito.find(p => p.nombre === nombre);
  if (encontrado) {
    encontrado.cantidad++;
  } else {
    carrito.push({ nombre: nombre, precio: precio, cantidad: 1 });
  }
  actualizarCarrito();
  alert(nombre + " agregado al carrito 🛒");
}

function actualizarCarrito() {
  let totalCantidad = 0;
  let totalPrecio = 0;
  carrito.forEach(p => {
    totalCantidad += p.cantidad;
    totalPrecio += p.precio * p.cantidad;
  });

  document.getElementById("contador").textContent = totalCantidad;

  let lista = document.getElementById("listaCarrito");
  lista.innerHTML = "";

  if (carrito.length === 0) {
    lista.innerHTML = "<p>Tu carrito está vacío</p>";
  } else {
    carrito.forEach((p, i) => {
      lista.innerHTML += `
        <div class="producto-carrito">
          <span><b>${p.nombre}</b><br>$${p.precio} MXN</span>
          <div class="cantidad">
            <button onclick="cambiarCantidad(${i}, -1)">-</button>
            <span>${p.cantidad}</span>
            <button onclick="cambiarCantidad(${i}, 1)">+</button>
            <button class="eliminar" onclick="eliminarProducto(${i})">🗑️</button>
          </div>
        </div>`;
    });
  }

  document.getElementById("totalCarrito").textContent = "Total: $" + totalPrecio + " MXN";
}

function cambiarCantidad(i, cambio) {
  carrito[i].cantidad += cambio;
  if (carrito[i].cantidad <= 0) {
    carrito.splice(i, 1);
  }
  actualizarCarrito();
}

function eliminarProducto(i) {
  carrito.splice(i, 1);
  actualizarCarrito();
}

function abrirCarrito() {
  actualizarCarrito();
  document.getElementById("vistaCarrito").style.display = "block";
  document.getElementById("vistaFormulario").style.display = "none";
  document.getElementById("vistaConfirmacion").style.display = "none";
  document.getElementById("carritoModal").classList.add("activo");
}

function cerrarCarrito() {
  document.getElementById("carritoModal").classList.remove("activo");
}

function mostrarFormulario() {
  if (carrito.length === 0) {
    alert("Tu carrito está vacío");
    return;
  }
  let total = 0;
  let resumen = "";
  carrito.forEach(p => {
    total += p.precio * p.cantidad;
    resumen += p.nombre + " x" + p.cantidad + " - $" + (p.precio * p.cantidad) + "<br>";
  });
  resumen += "<br><b>Total: $" + total + " MXN</b>";
  document.getElementById("resumenCompra").innerHTML = resumen;

  document.getElementById("vistaCarrito").style.display = "none";
  document.getElementById("vistaFormulario").style.display = "block";
  document.getElementById("vistaConfirmacion").style.display = "none";
}

function volverCarrito() {
  document.getElementById("vistaCarrito").style.display = "block";
  document.getElementById("vistaFormulario").style.display = "none";
  document.getElementById("vistaConfirmacion").style.display = "none";
}

function finalizarCompra(event) {
  event.preventDefault();
  let nombre = document.getElementById("nombre").value;
  let correo = document.getElementById("correo").value;
  let pago = document.getElementById("pago").value;

  let total = 0;
  carrito.forEach(p => { total += p.precio * p.cantidad; });

  document.getElementById("mensajeConfirmacion").innerHTML =
    "Gracias <b>" + nombre + "</b> por tu compra.<br>" +
    "Te mandamos la confirmación a <b>" + correo + "</b><br>" +
    "Método de pago: <b>" + pago + "</b><br>" +
    "Total pagado: <b>$" + total + " MXN</b>";

  carrito = [];
  actualizarCarrito();
  document.getElementById("vistaCarrito").style.display = "none";
  document.getElementById("vistaFormulario").style.display = "none";
  document.getElementById("vistaConfirmacion").style.display = "block";
}

// Cerrar si le dan clic afuera
window.onclick = function(e) {
  let modal = document.getElementById("carritoModal");
  if (e.target === modal) {
    cerrarCarrito();
  }
}
