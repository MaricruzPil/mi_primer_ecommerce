// ===============================
// PRODUCTOS
// ===============================
const productos = [
    { id: 1, nombre: "Laptop", precio: 12000, img: "img/laptop.png" },
    { id: 2, nombre: "Mouse inalámbrico", precio: 350, img: "img/mouse.png" },
    { id: 3, nombre: "Teclado mecánico", precio: 850, img: "img/teclado.png" },
    { id: 4, nombre: "Audífonos", precio: 550, img: "img/audifonos.png" },
    { id: 5, nombre: "Monitor 24''", precio: 3200, img: "img/monitor.png" }
];

let carrito = [];

// ===============================
// MOSTRAR PRODUCTOS
// ===============================
const contenedor = document.getElementById("productos");

productos.forEach(producto => {
  contenedor.innerHTML += `
    <div class="col-md-4 mb-4">
      <div class="card shadow-sm h-100 producto-card">
        <img src="${producto.img}" class="card-img-center producto-img" alt="${producto.nombre}" style= "width:50%; height:auto">
        <div class="card-body text-center">
          <h5 class="card-title fw-bold">${producto.nombre}</h5>
          <p class="text-success fs-5">$${producto.precio.toLocaleString("es-MX")}</p>
          <button class="btn btn-primary w-100" onclick="agregarAlCarrito(${producto.id})">
            Agregar al carrito
          </button>
        </div>
      </div>
    </div>
  `;
});


// ===============================
// FUNCIONES DEL CARRITO
// ===============================
function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);

    if (producto) {
        carrito.push(producto);
        actualizarCarrito();
    } else {
        alert("Producto no encontrado");
    }
}

function eliminarDelCarrito(index) {
    if (index >= 0 && index < carrito.length) {
        carrito.splice(index, 1);
        actualizarCarrito();
    }
}

function actualizarCarrito() {
    const lista = document.getElementById("carrito");
    lista.innerHTML = "";

    let total = 0;

    carrito.forEach((item, i) => {
        total += item.precio;

        lista.innerHTML += `
        <li class="list-group-item d-flex justify-content-between align-items-center">
            ${item.nombre} - $${item.precio}
            <button class="btn btn-danger btn-sm"
            onclick="eliminarDelCarrito(${i})">X</button>
        </li>
        `;
    });

    document.getElementById("total").innerText = total;
}

// ===============================
// FINALIZAR COMPRA
// ===============================
function finalizarCompra() {
    if (carrito.length === 0) {
        alert("El carrito está vacío");
    } else {
        alert("¡Gracias por tu compra! Total: $" +
            document.getElementById("total").innerText);

        carrito = [];
        actualizarCarrito();
    }
}