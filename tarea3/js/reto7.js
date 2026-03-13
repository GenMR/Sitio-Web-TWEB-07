function mostrar(opcion, event) {

    let texto = "";

    switch (opcion) {

        case 1:
            texto = "<strong>Guitarra:</strong> Instrumento de cuerda muy popular utilizado en rock, pop y música clásica.";
            break;

        case 2:
            texto = "<strong>Banjo:</strong> Instrumento típico de la música folk y bluegrass con un sonido brillante.";
            break;

        case 3:
            texto = "<strong>Ukelele:</strong> Pequeño instrumento originario de Hawái con sonido alegre y suave.";
            break;

        case 4:
            texto = "<strong>Mandolina:</strong> Instrumento de cuerdas dobles usado en música tradicional y folk.";
            break;

        case 5:
            texto = "<strong>Violín:</strong> Instrumento fundamental en la música clásica y en orquestas.";
            break;

    }

    let caja = document.getElementById("info");

    caja.innerHTML = texto;

    caja.style.left = event.pageX + "px";
    caja.style.top = event.pageY + "px";

    caja.style.display = "block";

}