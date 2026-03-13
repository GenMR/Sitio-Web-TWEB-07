let estudiantes = [];


function agregar() {

    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;

    let n1 = Number(document.getElementById("nota1").value);
    let n2 = Number(document.getElementById("nota2").value);
    let n3 = Number(document.getElementById("nota3").value);


    if (nombre == "" || apellido == "" || n1 == "" || n2 == "" || n3 == "") {

        Swal.fire("Error", "Complete todos los campos", "error");
        return;

    }

    let estudiante = {

        nombre: nombre,
        apellido: apellido,
        nota1: n1,
        nota2: n2,
        nota3: n3

    };


    estudiantes.push(estudiante);


    let combo = document.getElementById("listaEstudiantes");

    let opcion = document.createElement("option");

    opcion.value = estudiantes.length - 1;

    opcion.text = nombre + " " + apellido;

    combo.appendChild(opcion);


    document.getElementById("nombre").value = "";
    document.getElementById("apellido").value = "";
    document.getElementById("nota1").value = "";
    document.getElementById("nota2").value = "";
    document.getElementById("nota3").value = "";


    Swal.fire("Correcto", "Estudiante agregado", "success");

}


function calcularPromedio() {

    let combo = document.getElementById("listaEstudiantes");

    let index = combo.value;

    if (index == "") {

        Swal.fire("Error", "Seleccione un estudiante", "error");
        return;

    }


    let estudiante = estudiantes[index];


    let promedio = (estudiante.nota1 + estudiante.nota2 + estudiante.nota3) / 3;


    Swal.fire({

        title: estudiante.nombre + " " + estudiante.apellido,

        text: "Promedio: " + promedio.toFixed(2),

        icon: "info"

    });

}