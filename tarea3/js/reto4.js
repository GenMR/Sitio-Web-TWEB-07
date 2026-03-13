window.onload = function () {

    document.getElementById("estacion").onchange = function (e) {

        let opcion = e.target.value;

        let imagen = [
            "primavera.jpg",
            "verano.jpg",
            "otono.jpg",
            "invierno.jpg"
        ];

        let texto = [

            "La primavera en Japón es famosa por el florecimiento de los cerezos (sakura). Durante esta temporada las personas celebran el hanami, una tradición de contemplar las flores en parques y jardines.",

            "El verano japonés se caracteriza por festivales tradicionales, fuegos artificiales y el uso del yukata. Es una época vibrante llena de celebraciones culturales.",

            "El otoño transforma los paisajes con tonos rojos, naranjas y amarillos. El fenómeno del momiji atrae a muchos visitantes que desean observar el cambio de color de las hojas.",

            "El invierno trae paisajes nevados, especialmente en el norte del país. También es temporada de aguas termales (onsen) y festivales de nieve."

        ];


        if (opcion !== "") {

            let card = `
<div class="card shadow text-center">
<img src="imagenes/${imagen[opcion - 1]}" class="card-img-top img-fluid">
<div class="card-body">
<p class="card-text">${texto[opcion - 1]}</p>
</div>
</div>
`;

            document.getElementById("resultado").innerHTML = card;

        }

    };


    document.getElementById("btn-limpiar").onclick = function () {
        document.getElementById("resultado").innerHTML = "";
        document.getElementById("estacion").value = "";

    };

};