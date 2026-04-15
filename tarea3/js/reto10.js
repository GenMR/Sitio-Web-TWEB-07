let empleados = [

    {
        cedula: "109110338",
        nombre: "Juan",
        apellidos: "Pérez González",
        lugar: "San José, Costa Rica",
        foto: "imagenes/emp1.jpg"
    },

    {
        cedula: "209110338",
        nombre: "María",
        apellidos: "López Ramírez",
        lugar: "Cartago, Costa Rica",
        foto: "imagenes/emp2.jpg"
    },

    {
        cedula: "309110338",
        nombre: "Carlos",
        apellidos: "Villegas Sánchez",
        lugar: "Alajuela, Costa Rica",
        foto: "imagenes/emp3.jpg"
    },

    {
        cedula: "409110338",
        nombre: "Laura",
        apellidos: "Monastiel Ruiz",
        lugar: "Heredia, Costa Rica",
        foto: "imagenes/emp4.jpg"
    },

    {
        cedula: "509110338",
        nombre: "Andrés",
        apellidos: "Vargas Soto",
        lugar: "Puntarenas, Costa Rica",
        foto: "imagenes/emp5.jpg"
    }

];


function buscarEmpleado() {

    let cedula = document.getElementById("cedula").value;

    if (cedula == "") {

        Swal.fire({
            icon: "error",
            title: "Campo vacío",
            text: "Debe ingresar una cédula"
        });

        return;

    }

    let encontrado = false;

    for (let i = 0; i < empleados.length; i++) {

        if (cedula == empleados[i].cedula) {

            document.getElementById("nombre").innerHTML = empleados[i].nombre;

            document.getElementById("apellidos").innerHTML = empleados[i].apellidos;

            document.getElementById("lugar").innerHTML = empleados[i].lugar;

            document.getElementById("foto").src = empleados[i].foto;

            encontrado = true;

            break;

        }

    }


    if (!encontrado) {

        Swal.fire({
            icon: "error",
            title: "Usuario no encontrado",
            text: "El usuario NO existe"
        });

    }

}

function limpiar() {

    document.getElementById("cedula").value = "";
    document.getElementById("nombre").innerHTML = "";
    document.getElementById("apellidos").innerHTML = "";
    document.getElementById("lugar").innerHTML = "";
    document.getElementById("foto").src = "";

}