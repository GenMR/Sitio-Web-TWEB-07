$(document).ready(function () {
    $("#equipoLumina").owlCarousel({
        rewind: true,
        margin: 30,
        nav: true,
        dots: true,
        autoplay: true,
        autoplayTimeout: 2500,
        autoplaySpeed: 1000,
        autoplayHoverPause: true,
        responsive: {
            0: { items: 1 },
            768: { items: 2 },
            1000: { items: 4 }
        }
    });
});