function enviar() {
  const contenedorResultado = document.getElementById("resultado");

  try {
    const nombre = document.getElementById("Nombre").value.trim();
    const producto = document.getElementById("Producto").value.trim();
    const cantidad = Number(document.getElementById("Cantidad").value);
    const precio = Number(document.getElementById("Precio").value);

    if (nombre === "" || producto === "" || cantidad <= 0 || precio <= 0) {
      throw new Error("Los campos no pueden estar vacíos");
    }

    const subtotal = cantidad * precio;
    let total = 0;

    if (subtotal > 200) {
      total = subtotal * (1 - 0.10);
    } else {
      total = subtotal * (1 - 0.18);
    }

    const datosCompra = {
      nombre: nombre,
      producto: producto,
      cantidad: cantidad,
      precio: precio,
      total: Number(total.toFixed(2))
    };

    console.log(JSON.stringify(datosCompra, null, 2));
    contenedorResultado.textContent = `Compra realizada. Total a pagar: S/ ${datosCompra.total}`;

  } catch (error) {
    console.error(JSON.stringify({ error: error.message }, null, 2));
    contenedorResultado.textContent = error.message;
  }
}
