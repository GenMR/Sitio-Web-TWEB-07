// Base de datos (JSON local)
const servicios = [
    { nombre: "Masaje Relajante", categoria: "masajes", descripcion: "Técnicas suaves para liberar tensiones y promover la relajación profunda.", duracion: "60 min", precio: "$60", img: "imagenes/serv1.jpg" },
    { nombre: "Masaje con Piedras Calientes", categoria: "masajes", descripcion: "Calor profundo para relajar músculos y aliviar el estrés acumulado.", duracion: "75 min", precio: "$85", img: "imagenes/serv2.jpg" },
    { nombre: "Masaje Deportivo", categoria: "masajes", descripcion: "Ideal para atletas, ayuda en la recuperación muscular y mejora el rendimiento.", duracion: "60 min", precio: "$70", img: "imagenes/serv3.jpg" },
    { nombre: "Limpieza Facial Profunda", categoria: "faciales", descripcion: "Eliminación de impurezas y revitalización de la piel con productos naturales.", duracion: "50 min", precio: "$55", img: "imagenes/serv4.jpg" },
    { nombre: "Facial Hidratante", categoria: "faciales", descripcion: "Hidratación intensa que devuelve la luminosidad a tu rostro.", duracion: "45 min", precio: "$50", img: "imagenes/serv5.jpg" },
    { nombre: "Aromaterapia", categoria: "terapias", descripcion: "Aceites esenciales para equilibrar la mente, el cuerpo y el espíritu.", duracion: "60 min", precio: "$65", img: "imagenes/serv6.jpg" },
    { nombre: "Terapia de Reflexología", categoria: "terapias", descripcion: "Estimulación de puntos en pies y manos para activar la energía del cuerpo.", duracion: "45 min", precio: "$55", img: "imagenes/serv7.jpg" },
    { nombre: "Exfoliación Corporal", categoria: "terapias", descripcion: "Renovación de la piel con productos orgánicos, dejándola suave y radiante.", duracion: "50 min", precio: "$60", img: "imagenes/serv8.jpg" }
];

function renderizarServicios(serviciosFiltrados) {
    const container = document.getElementById('servicios-container');

    if (serviciosFiltrados.length === 0) {
        container.innerHTML = '<div class="sin-resultados">No encontramos servicios con esos criterios.</div>';
        return;
    }

    container.innerHTML = serviciosFiltrados.map(servicio => `
        <div class="servicio-card">
            <img src="${servicio.img}" alt="${servicio.nombre}" class="servicio-img">
            <div class="servicio-info">
                <span class="servicio-categoria">${servicio.categoria.charAt(0).toUpperCase() + servicio.categoria.slice(1)}</span>
                <h3>${servicio.nombre}</h3>
                <p class="servicio-descripcion">${servicio.descripcion}</p>
                <div class="servicio-detalles">
                    <span class="servicio-duracion">⏱ ${servicio.duracion}</span>
                    <span class="servicio-precio">${servicio.precio}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function filtrarServicios() {
    const busqueda = document.getElementById('buscador').value.toLowerCase();
    const categoria = document.getElementById('categoria').value;

    const filtrados = servicios.filter(servicio => {
        const coincideBusqueda = servicio.nombre.toLowerCase().includes(busqueda) ||
            servicio.descripcion.toLowerCase().includes(busqueda);
        const coincideCategoria = categoria === 'todos' || servicio.categoria === categoria;
        return coincideBusqueda && coincideCategoria;
    });

    renderizarServicios(filtrados);
}

document.addEventListener('DOMContentLoaded', () => {
    renderizarServicios(servicios);

    document.getElementById('buscador').addEventListener('input', filtrarServicios);
    document.getElementById('categoria').addEventListener('change', filtrarServicios);
});