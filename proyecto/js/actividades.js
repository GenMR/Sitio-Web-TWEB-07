
emailjs.init("T3R08LC6Lt1w9DdSN");

const actividadesData = [
    { nombre: "Yoga al amanecer", url: "https://www.youtube.com/embed/1En6toGgYGQ?autoplay=1&mute=1", tipo: "Video" },
    { nombre: "Meditación guiada", url: "https://www.youtube.com/embed/9-IOMXpv7Ys?autoplay=1&mute=1", tipo: "Video" },
    { nombre: "Senderismo consciente", url: "https://es.wikipedia.org/wiki/Senderismo", tipo: "Artículo" },
    { nombre: "Taller de aromaterapia", url: "https://www.youtube.com/embed/FWi8ekcnws0?autoplay=1&mute=1", tipo: "Video" },
    { nombre: "Ritual de sonido", url: "https://www.youtube.com/embed/LcbVqTVA_1A?autoplay=1&mute=1", tipo: "Video" }
];

document.addEventListener("DOMContentLoaded", function () {
    const select = document.getElementById("actividadSelect");
    if (select) {
        select.innerHTML = '<option selected disabled value="">Selecciona una actividad...</option>';
        actividadesData.forEach(act => {
            const option = document.createElement("option");
            option.value = act.url;
            option.textContent = `${act.nombre} (${act.tipo})`;
            select.appendChild(option);
        });
    }
});

function irActividad() {
    const select = document.getElementById("actividadSelect");
    const url = select.value;

    if (!url) {
        Swal.fire({
            icon: "info",
            iconColor: "#d4af37",
            title: "Atención",
            text: "Por favor, selecciona una actividad primero.",
            confirmButtonColor: "#d4af37",
            background: "#fff",
            color: "#000"
        });
        return;
    }

    window.open(url, "_blank");
}

function validarEmail(email) {
    const expression = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/;
    return expression.test(email);
}

function mostrarError() {
    Swal.fire({
        icon: "info",
        iconColor: "#d4af37",
        title: "Atención",
        text: "Por favor, completa todos los campos obligatorios *",
        confirmButtonColor: "#d4af37",
        background: "#fff",
        color: "#000"
    });
}

function enviarEncuesta() {
    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const actividadSugerida = document.getElementById("actividadSugerida").value.trim();
    const calificacion = document.querySelector('input[name="calificacion"]:checked');
    const frecuencia = document.getElementById("frecuencia").value;
    const mensaje = document.getElementById("mensaje").value.trim();
    const novedades = document.querySelector('input[name="novedades"]:checked') ? "Sí" : "No";

    if (nombre === "" || email === "" || !validarEmail(email) || actividadSugerida === "" || !calificacion || !frecuencia || frecuencia === "Selecciona una opción...") {
        mostrarError();
        return;
    }

    const templateParams = {
        nombre: nombre,
        email: email,
        actividad: actividadSugerida,
        calificacion: calificacion.value,
        frecuencia: frecuencia,
        novedades: novedades,
        mensaje: mensaje || "Sin mensaje adicional"
    };

    emailjs.send("service_iw0flcr", "template_actividades", templateParams)
        .then(function (response) {
            Swal.fire({
                icon: "success",
                iconColor: "#d4af37",
                title: "¡Encuesta enviada!",
                text: "Gracias por tu opinión. Tus respuestas nos ayudan a mejorar.",
                confirmButtonColor: "#d4af37",
                background: "#fff",
                color: "#000"
            });
            limpiarFormulario();
        }, function (error) {
            Swal.fire({
                icon: "error",
                iconColor: "#c82b2b",
                title: "Error",
                text: "Hubo un problema al enviar la encuesta. Por favor, intenta de nuevo.",
                confirmButtonColor: "#d4af37",
                background: "#fff",
                color: "#000"
            });
            console.error("Error al enviar:", error);
        });
}

function limpiarFormulario() {
    document.getElementById("nombre").value = "";
    document.getElementById("email").value = "";
    document.getElementById("actividadSugerida").value = "";
    const radios = document.querySelectorAll('input[name="calificacion"]');
    radios.forEach(radio => radio.checked = false);
    document.getElementById("frecuencia").value = "Selecciona una opción...";
    document.getElementById("mensaje").value = "";
    const checkbox = document.querySelector('input[name="novedades"]');
    if (checkbox) checkbox.checked = false;
}