let a;
let n;

window.onload = function () {


    document.getElementById("destino").onchange = function (e) {

        a = e.target.value;

        if (a == "") {

            document.getElementById("imagen").src = "imagenes/viajes.jpg";

            return;

        }

        if (a == "Japon") {

            var imagen = "imagenes/japon.jpg";

        } else if (a == "Italia") {

            var imagen = "imagenes/italia.jpg";

        } else if (a == "Canada") {

            var imagen = "imagenes/canada.jpg";

        } else if (a == "Brasil") {

            var imagen = "imagenes/brasil.jpg";

        }

        document.getElementById("imagen").src = imagen;

    }

    document.getElementById("tipo").onchange = function (es) {

        n = es.target.value;

    }

}


function calcular() {


    if (document.getElementById("destino").value == "" ||
        document.getElementById("tipo").value == "") {

        Swal.fire({
            icon: "info",
            title: "Atención",
            text: "Debe seleccionar destino y tipo de viaje"
        });

        return;

    }

    var precio = 0;


    switch (a) {


        case "Japon":

            if (n == "Sencillo")

                precio = 1200;

            else

                precio = 2000;

            break;


        case "Italia":

            if (n == "Sencillo")

                precio = 1100;

            else

                precio = 1800;

            break;


        case "Canada":

            if (n == "Sencillo")

                precio = 900;

            else

                precio = 1500;

            break;


        case "Brasil":

            if (n == "Sencillo")

                precio = 700;

            else

                precio = 1200;

            break;

        default:
            break;
    }



    let imagenDireccion = "imagenes/" + a + ".jpg";


    Swal.fire({

        imageUrl: imagenDireccion,

        html:

            "<p>Destino seleccionado: " +

            a +

            "<br><br> Tipo de viaje: " +

            n +

            "<br><br><strong>Precio del paquete:</strong></p>$" +

            precio,

        imageWidth: 450,

        imageHeight: 350,

        imageAlt: "Destino " + a,

    });

}