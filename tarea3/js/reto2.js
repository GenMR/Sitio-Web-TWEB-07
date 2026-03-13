function facturar() {

    let cliente = document.getElementById("cliente").value;
    let articulo = document.getElementById("articulo").value;
    let cantidad = document.getElementById("cantidad").value;
    let precio = document.getElementById("precio").value;

    if (cliente === "" || articulo === "" || cantidad === "" || precio === "") {

        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Debe completar todos los datos'
        });

        return;
    }

    let subtotal = cantidad * precio;
    let iva = subtotal * 0.13;
    let servicio = subtotal * 0.05;
    let total = subtotal + iva + servicio;

    document.getElementById("rCliente").textContent = cliente;
    document.getElementById("rArticulo").textContent = articulo;
    document.getElementById("rCantidad").textContent = cantidad;
    document.getElementById("rPrecio").textContent = "₡ " + precio;

    document.getElementById("rSubtotal").textContent = "₡ " + subtotal.toFixed(2);
    document.getElementById("rIVA").textContent = "₡ " + iva.toFixed(2);
    document.getElementById("rServicio").textContent = "₡ " + servicio.toFixed(2);
    document.getElementById("rTotal").textContent = "₡ " + total.toFixed(2);

}


function borrar() {

    document.getElementById("cliente").value = "";
    document.getElementById("articulo").value = "";
    document.getElementById("cantidad").value = "";
    document.getElementById("precio").value = "";

    document.getElementById("rCliente").textContent = "";
    document.getElementById("rArticulo").textContent = "";
    document.getElementById("rCantidad").textContent = "";
    document.getElementById("rPrecio").textContent = "";
    document.getElementById("rSubtotal").textContent = "";
    document.getElementById("rIVA").textContent = "";
    document.getElementById("rServicio").textContent = "";
    document.getElementById("rTotal").textContent = "";

}


