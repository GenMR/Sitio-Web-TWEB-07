function convertirDolares() {

    let dolares = document.getElementById("dolares").value;
    let tipoCambio = document.getElementById("tipoCambio1").value;

    if (dolares === "" || tipoCambio === "") {

        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Debe completar los datos'
        });

        return;
    }

    let resultado = dolares * tipoCambio;

    document.getElementById("resultadoColones").value =
        "₡ " + resultado.toFixed(2);
}



function convertirColones() {

    let colones = document.getElementById("colones").value;
    let tipoCambio = document.getElementById("tipoCambio2").value;

    if (colones === "" || tipoCambio === "") {

        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Debe completar los datos'
        });

        return;
    }

    let resultado = colones / tipoCambio;

    document.getElementById("resultadoDolares").value =
        "$ " + resultado.toFixed(2);
}



function limpiarDolares() {

    document.getElementById("dolares").value = "";
    document.getElementById("tipoCambio1").value = "";
    document.getElementById("resultadoColones").value = "";
}



function limpiarColones() {

    document.getElementById("colones").value = "";
    document.getElementById("tipoCambio2").value = "";
    document.getElementById("resultadoDolares").value = "";
}