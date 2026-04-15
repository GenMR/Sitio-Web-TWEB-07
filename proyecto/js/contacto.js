emailjs.init("T3R08LC6Lt1w9DdSN");

function mostrarError() {
    Swal.fire({
        icon: "info",
        iconColor: "#d4af37",
        title: "Atención",
        text: "Por favor, completa todos los campos obligatorios.",
        confirmButtonColor: "#d4af37",
        background: "#fff",
        color: "#000"
    });
}

function mostrarExito(mensaje) {
    Swal.fire({
        icon: "success",
        iconColor: "#d4af37",
        title: "¡Enviado!",
        text: mensaje,
        confirmButtonColor: "#d4af37",
        background: "#fff",
        color: "#000"
    });
}

function validarEmail(email) {
    const expression = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/;
    return expression.test(email);
}

// CONTACTO

function enviarContacto() {
    const nombre = document.getElementById("nombreContacto").value.trim();
    const email = document.getElementById("emailContacto").value.trim();
    const telefono = document.getElementById("telefonoContacto").value.trim();
    const mensaje = document.getElementById("mensajeContacto").value.trim();

    if (nombre === "" || email === "" || mensaje === "") {
        mostrarError();
        return;
    }

    if (!validarEmail(email)) {
        mostrarError();
        return;
    }

    const templateParams = {
        nombre: nombre,
        email: email,
        telefono: telefono || "No especificado",
        mensaje: mensaje
    };

    emailjs.send("service_iw0flcr", "template_contacto", templateParams)
        .then(function () {
            mostrarExito("Gracias por tu mensaje. Te responderemos pronto.");
            limpiarContacto();
        })
        .catch(function (error) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Hubo un problema al enviar el mensaje. Intenta de nuevo.",
                confirmButtonColor: "#d4af37"
            });
            console.error(error);
        });
}

function limpiarContacto() {
    document.getElementById("nombreContacto").value = "";
    document.getElementById("emailContacto").value = "";
    document.getElementById("telefonoContacto").value = "";
    document.getElementById("mensajeContacto").value = "";
}

// SUSCRIPCIÓN

function enviarSuscripcion() {
    const email = document.getElementById("emailSuscripcion").value.trim();

    if (email === "") {
        mostrarError();
        return;
    }

    if (!validarEmail(email)) {
        mostrarError();
        return;
    }

    const templateParams = {
        email: email
    };

    emailjs.send("service_iw0flcr", "template_suscripcion", templateParams)
        .then(function () {
            mostrarExito("¡Suscripción exitosa! Recibirás nuestras novedades.");
            limpiarSuscripcion();
        })
        .catch(function (error) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Hubo un problema al suscribirte. Intenta de nuevo.",
                confirmButtonColor: "#d4af37"
            });
            console.error(error);
        });
}

function limpiarSuscripcion() {
    document.getElementById("emailSuscripcion").value = "";
}