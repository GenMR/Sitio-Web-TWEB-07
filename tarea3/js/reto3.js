function menu() {

    let seleccion = document.getElementById("peliculas").value;

    switch (seleccion) {

        case "magaly":

            Swal.fire({
                icon: "success",
                title: "Cine Magaly",
                text: "Abriendo programación...",
                showConfirmButton: false,
                timer: 1500
            }).then(() => {
                window.open("https://cinemagaly.com/programacion", "_blank");
            });

            break;


        case "peli1":

            Swal.fire({
                icon: "success",
                title: "Hamnet",
                text: "Redireccionando al sitio...",
                showConfirmButton: false,
                timer: 1500
            }).then(() => {
                window.open("https://cinemagaly.com/pelicula/hamnet", "_blank");
            });

            break;


        case "peli2":

            Swal.fire({
                icon: "success",
                title: "La piel del agua",
                text: "Redireccionando al sitio...",
                showConfirmButton: false,
                timer: 1500
            }).then(() => {
                window.open("https://cinemagaly.com/pelicula/la-piel-del-agua", "_blank");
            });

            break;


        case "peli3":

            Swal.fire({
                icon: "success",
                title: "Agente secreto",
                text: "Redireccionando al sitio...",
                showConfirmButton: false,
                timer: 1500
            }).then(() => {
                window.open("https://cinemagaly.com/pelicula/agente-secreto", "_blank");
            });

            break;


        case "peli4":

            Swal.fire({
                icon: "success",
                title: "La novia",
                text: "Redireccionando al sitio...",
                showConfirmButton: false,
                timer: 1500
            }).then(() => {
                window.open("https://cinemagaly.com/pelicula/la-novia", "_blank");
            });

            break;


        case "peli5":

            Swal.fire({
                icon: "success",
                title: "Las Notas Sentimentales de la Memoria",
                text: "Redireccionando al sitio...",
                showConfirmButton: false,
                timer: 1500
            }).then(() => {
                window.open("https://cinemagaly.com/pelicula/las-notas-sentimentales-de-la-memoria", "_blank");
            });

            break;

    }

}