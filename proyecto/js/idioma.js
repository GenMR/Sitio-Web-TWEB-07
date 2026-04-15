const translations = {
    es: {
        // Menú
        menuInicio: "Inicio",
        menuNosotros: "Nosotros",
        menuServicios: "Servicios",
        menuOfertas: "Ofertas",
        menuActividades: "Actividades",
        menuGaleria: "Galería",
        menuContacto: "Contacto",
        menuTour: "Tour 360",
        spanish: "Es",
        english: "En",

        // Hero
        heroTitulo: "Un espacio para reconectar",
        heroSubtitulo: "Promoviendo tu bienestar desde 2011",

        // Sobre Lúmina
        sobreTitulo: "Sobre Lúmina Spa",
        sobreTexto1: "En lo profundo de las montañas de Cartago, Costa Rica, rodeados de bosque nuboso y el sonido tranquilo de la naturaleza, nace Lúmina Spa. Un refugio diseñado para desconectarte del ruido de la ciudad y reconectar con vos mismo.",
        sobreTexto2: "Nuestro espacio está inmerso entre diversos árboles, donde la neblina matutina y el canto de las aves crean el ambiente perfecto para la relajación. Aquí, cada terapia se fusiona con los elementos naturales: el aroma de la tierra húmeda después de la lluvia, la frescura del aire puro de la montaña y la calidez de la madera que nos abriga.",
        sobreTexto3: "Ofrecemos experiencias sensoriales únicas que combinan técnicas ancestrales de relajación con la energía revitalizante del bosque. Ya sea un masaje al aire libre escuchando el fluir del río cercano o una sesión de aromaterapia con esencias de plantas nativas, cada momento en Lúmina está pensado para tu bienestar integral.",

        // Servicios
        serviciosTitulo: "Servicios",
        serviciosTexto: "Masajes relajantes, faciales, aromaterapia y terapias holísticas pensadas para tu bienestar integral.",
        verMas: "Ver más",

        // Ofertas
        ofertasTitulo: "Ofertas & Eventos",
        ofertasTexto: "Promociones mensuales, paquetes especiales para parejas y experiencias únicas para consentirte.",

        // Actividades
        actividadesTitulo: "Actividades",
        actividadesTexto: "Yoga relajante, meditación guiada y sesiones de respiración consciente para equilibrar tu energía.",

        // Galería
        galeriaTitulo: "Galería",
        galeriaTexto: "Conocé nuestros espacios, ambientes y experiencias diseñadas para tu descanso y renovación.",

        // Experiencia Lúmina
        experienciaTitulo: "Experiencia Lúmina",

        // Testimonios
        reviewsTitulo: "Lo que dicen nuestros clientes",
        review1: "Una experiencia increíble. Desde que entré sentí paz. El masaje relajante fue de otro nivel.",
        review1Autor: "— Andrea M.",
        review2: "El lugar es hermoso, huele delicioso y el trato es súper profesional. Definitivamente vuelvo.",
        review2Autor: "— Camila R.",
        review3: "Me encantó la experiencia de aromaterapia, salí renovada y con otra energía.",
        review3Autor: "— Sofía L.",
        review4: "Los masajes con piedras calientes son una maravilla. Salí completamente relajada, como nueva.",
        review4Autor: "— Mariana Q.",
        review5: "El lugar es un paraíso escondido. La atención es excelente y los tratamientos de primera calidad.",
        review5Autor: "— Roberto C.",
        review6: "La terapia de aromaterapia con esencias naturales transformó mi día. Volveré sin duda.",
        review6Autor: "— Valentina P.",

        // Footer
        derechos: "Todos los derechos reservados",
        email: "contacto@luminaspa.com",
        telefono: "+506 8888-7777"
    },

    en: {
        // Menu
        menuInicio: "Home",
        menuNosotros: "About Us",
        menuServicios: "Services",
        menuOfertas: "Offers",
        menuActividades: "Activities",
        menuGaleria: "Gallery",
        menuContacto: "Contact",
        menuTour: "360 Tour",
        spanish: "Es",
        english: "En",

        // Hero
        heroTitulo: "A space to reconnect",
        heroSubtitulo: "Promoting your wellness since 2011",

        // About Lúmina
        sobreTitulo: "About Lúmina Spa",
        sobreTexto1: "Deep in the mountains of Cartago, Costa Rica, surrounded by cloud forest and the quiet sound of nature, Lúmina Spa was born. A refuge designed to disconnect from the city noise and reconnect with yourself.",
        sobreTexto2: "Our space is immersed among various trees, where the morning mist and bird song create the perfect environment for relaxation. Here, each therapy merges with natural elements: the aroma of damp earth after rain, the freshness of pure mountain air and the warmth of the wood that shelters us.",
        sobreTexto3: "We offer unique sensory experiences that combine ancestral relaxation techniques with the revitalizing energy of the forest. Whether it's an outdoor massage listening to the flow of the nearby river or an aromatherapy session with native plant essences, every moment at Lúmina is designed for your integral well-being.",

        // Services
        serviciosTitulo: "Services",
        serviciosTexto: "Relaxing massages, facials, aromatherapy and holistic therapies designed for your integral well-being.",
        verMas: "See more",

        // Offers
        ofertasTitulo: "Offers & Events",
        ofertasTexto: "Monthly promotions, special packages for couples and unique experiences to treat yourself.",

        // Activities
        actividadesTitulo: "Activities",
        actividadesTexto: "Relaxing yoga, guided meditation and conscious breathing sessions to balance your energy.",

        // Gallery
        galeriaTitulo: "Gallery",
        galeriaTexto: "Discover our spaces, environments and experiences designed for your rest and renewal.",

        // Lúmina Experience
        experienciaTitulo: "Lúmina Experience",

        // Testimonials
        reviewsTitulo: "What our clients say",
        review1: "An incredible experience. From the moment I entered I felt peace. The relaxing massage was on another level.",
        review1Autor: "— Andrea M.",
        review2: "The place is beautiful, it smells delicious and the service is super professional. I will definitely come back.",
        review2Autor: "— Camila R.",
        review3: "I loved the aromatherapy experience, I left renewed and with renewed energy.",
        review3Autor: "— Sofía L.",
        review4: "The hot stone massages are wonderful. I left completely relaxed, like new.",
        review4Autor: "— Mariana Q.",
        review5: "The place is a hidden paradise. The attention is excellent and the treatments are top quality.",
        review5Autor: "— Roberto C.",
        review6: "The aromatherapy with natural essences transformed my day. I will definitely come back.",
        review6Autor: "— Valentina P.",

        // Footer
        derechos: "All rights reserved",
        email: "contacto@luminaspa.com",
        telefono: "+506 8888-7777"
    }
};

function changeLanguage() {
    const lang = document.documentElement.lang === 'es' ? 'en' : 'es';
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang][key]) {
            element.innerHTML = translations[lang][key];
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.lang = 'es';
});