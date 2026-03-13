let votos = [];

function votar() {

    let nombre = document.getElementById("nombre").value;
    let cedula = document.getElementById("cedula").value;
    let correo = document.getElementById("correo").value;
    let nacimiento = document.getElementById("nacimiento").value;

    if (nombre == "" || cedula == "" || correo == "" || nacimiento == "") {

        Swal.fire({
            icon: "error",
            title: "Campos incompletos",
            text: "Debe completar todos los datos"
        });

        return;
    }


    let ahora = new Date();

    let fecha = ahora.toLocaleDateString();
    let hora = ahora.toLocaleTimeString();


    let voto = {

        nombre: nombre,
        cedula: cedula,
        correo: correo,
        nacimiento: nacimiento,
        fecha: fecha,
        hora: hora

    };

    votos.push(voto);


    Swal.fire({
        icon: "success",
        title: "Voto registrado",
        text: "Gracias por participar en la votación"
    }).then(() => {

        mostrarReporte();

    });

    limpiar();

}


function mostrarReporte() {

    let reporte = "";

    for (let i = 0; i < votos.length; i++) {

        reporte +=
            "<b>Nombre:</b> " + votos[i].nombre + "<br>" +
            "<b>Cédula:</b> " + votos[i].cedula + "<br>" +
            "<b>Correo:</b> " + votos[i].correo + "<br>" +
            "<b>Nacimiento:</b> " + votos[i].nacimiento + "<br>" +
            "<b>Fecha del voto:</b> " + votos[i].fecha + "<br>" +
            "<b>Hora del voto:</b> " + votos[i].hora + "<br><br>";

    }

    Swal.fire({
        title: "<br>" + "Reporte de votos",
        html: reporte,
        width: 600
    });

}


function limpiar() {

    document.getElementById("nombre").value = "";
    document.getElementById("cedula").value = "";
    document.getElementById("correo").value = "";
    document.getElementById("nacimiento").value = "";

}