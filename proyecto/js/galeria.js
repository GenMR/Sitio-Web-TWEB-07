document.addEventListener('DOMContentLoaded', function () {


    baguetteBox.run('.tz-gallery', {
        captions: true,
        buttons: 'auto',
        animation: 'slideIn',
        overlayBackgroundColor: 'rgba(0,0,0,0.85)'
    });


    // BUSCADOR FOTOGRÁFICO

    const buscador = document.getElementById('buscadorFotos');
    const galeriaItems = document.querySelectorAll('.galeria-item');

    const mensaje = document.createElement('p');
    mensaje.textContent = "No se encontraron imágenes con ese criterio";
    mensaje.style.textAlign = "center";
    mensaje.style.marginTop = "30px";
    mensaje.style.color = "#999";
    mensaje.style.display = "none";


    const contenedor = document.querySelector('.sec-galeria .cnt');
    contenedor.appendChild(mensaje);

    if (buscador) {
        buscador.addEventListener('input', function () {
            const busqueda = this.value.toLowerCase().trim();
            let hayResultados = false;

            galeriaItems.forEach(item => {
                const titulo = item.getAttribute('data-titulo').toLowerCase();

                if (busqueda === '' || titulo.includes(busqueda)) {
                    item.style.display = '';
                    hayResultados = true;
                } else {
                    item.style.display = 'none';
                }
            });

            if (!hayResultados) {
                mensaje.style.display = "block";
            } else {
                mensaje.style.display = "none";
            }
        });
    }



    // LIGHTBOX VIDEO 

    const lightbox = document.getElementById("videoLightbox");

    if (lightbox) {
        lightbox.addEventListener("click", function (e) {
            if (e.target === this) {
                cerrarVideo();
            }
        });
    }

});



//  VIDEO

function mostrarVideo() {
    const lightbox = document.getElementById("videoLightbox");
    const iframe = document.getElementById("videoIframe");

    lightbox.style.display = "flex";
    iframe.src = "https://www.youtube.com/embed/VF106c6IMTE?autoplay=1&mute=1";
}

function cerrarVideo() {
    const lightbox = document.getElementById("videoLightbox");
    const iframe = document.getElementById("videoIframe");

    iframe.src = "";
    lightbox.style.display = "none";
}