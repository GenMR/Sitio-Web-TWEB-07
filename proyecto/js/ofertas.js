let paqueteSeleccionado = "";
let complementoSeleccionado = "";

window.onload = function () {
    document.getElementById("paquete").onchange = function (e) {
        paqueteSeleccionado = e.target.value;
    }

    document.getElementById("complemento").onchange = function (e) {
        complementoSeleccionado = e.target.value;
    }
}

function calcularOferta() {
    if (!paqueteSeleccionado) {
        Swal.fire({
            icon: "info",
            iconColor: "#d4af37",
            title: "Atención",
            text: "Por favor, selecciona un paquete principal.",
            confirmButtonColor: "#d4af37"
        });
        return;
    }

    if (!complementoSeleccionado) {
        Swal.fire({
            icon: "info",
            iconColor: "#d4af37",
            title: "Atención",
            text: "Por favor, selecciona un complemento adicional.",
            confirmButtonColor: "#d4af37"
        });
        return;
    }

    const paquetes = {
        premium: { nombre: "Experiencia Premium", precioBase: 150, descripcion: "Masaje relajante + Jacuzzi privado + Aromaterapia", duracion: "90 min" },
        romantica: { nombre: "Escapada Romántica", precioBase: 200, descripcion: "Masaje para parejas + Cena romántica + Flores", duracion: "120 min" },
        completo: { nombre: "Día de Spa Completo", precioBase: 180, descripcion: "Masaje + Facial + Exfoliación + Almuerzo", duracion: "180 min" },
        express: { nombre: "Relajación Express", precioBase: 60, descripcion: "Masaje de 30 min + Té de hierbas", duracion: "30 min" }
    };

    const complementos = {
        jacuzzi: { nombre: "Jacuzzi privado", precio: 40 },
        champagne: { nombre: "Copa de champagne", precio: 15 },
        toalla: { nombre: "Toalla conmemorativa", precio: 10 },
        extension: { nombre: "Extensión 30 min", precio: 25 },
        ninguno: { nombre: "Ninguno", precio: 0 }
    };

    const paquete = paquetes[paqueteSeleccionado];
    const complemento = complementos[complementoSeleccionado];

    const precioTotal = paquete.precioBase + complemento.precio;

    let imagen = "";
    switch (paqueteSeleccionado) {
        case "premium": imagen = "imagenes/ofer1.jpg"; break;
        case "romantica": imagen = "imagenes/ofer2.jpg"; break;
        case "completo": imagen = "imagenes/ofer3.jpg"; break;
        case "express": imagen = "imagenes/ofer4.jpg"; break;
        default: imagen = "imagenes/ofer0.jpg";
    }

    Swal.fire({
        title: `<span style="color: #d4af37; font-size: 28px;">${paquete.nombre}</span>`,
        html: `
            <div style="text-align: center;">
                <img src="${imagen}" alt="${paquete.nombre}" style="width: 100%; max-width: 400px; height: 200px; object-fit: cover; border-radius: 12px; margin-bottom: 20px;">
                <p style="color: #666; font-size: 14px; line-height: 1.5; margin-bottom: 15px;">${paquete.descripcion}</p>
                <div style="display: flex; justify-content: center; gap: 15px; margin-bottom: 15px; font-size: 14px; color: #888;">
                    <span>⏱ ${paquete.duracion}</span>
                    <span>✨ +${complemento.nombre}</span>
                </div>
                <div style="display: flex; justify-content: center; align-items: center; gap: 15px; margin-bottom: 20px;">
                    <span style="font-size: 28px; font-weight: bold; color: #d4af37;">$${precioTotal}</span>
                    <span style="font-size: 18px; color: #999; text-decoration: line-through;">$${paquete.precioBase + complemento.precio + 30}</span>
                    <span style="background: #d4af37; color: #000; padding: 4px 10px; border-radius: 20px; font-size: 12px; font-weight: bold;">Ahorra $30</span>
                </div>
                <hr style="border-color: #d4af37; margin: 20px 0;">
                <p style="color: #000;">Contáctanos para reservar esta experiencia</p>
            </div>
        `,
        confirmButtonText: "Entendido",
        confirmButtonColor: "#d4af37",
        background: "#fff",
        color: "#000",
        width: "600px",
        padding: "20px"
    });
}