/* Complemento de Servicios: atributos que el traductor de textos no modifica. */
(() => {
    const placeholders = {
        fugaNombre: ["Escriba su nombre completo", "Enter your full name"],
        fugaTelefono: ["Ejemplo: 8888-8888", "Example: 8888-8888"],
        fugaBarrio: ["Indique el barrio o sector", "Enter the neighborhood or sector"],
        fugaUbicacion: ["Indique dónde se encuentra la fuga", "Describe where the leak is located"],
        fugaDescripcion: ["Describa el problema observado", "Describe the problem you observed"],
        fugaMapa: ["https://maps.app.goo.gl/...", "https://maps.app.goo.gl/..."]
    };
    const altText = {
        "Sistema de abastecimiento de agua potable de ASADA Tronadora": "ASADA Tronadora drinking water supply system",
        "Mantenimiento de la red de agua potable": "Drinking water network maintenance",
        "Gestión del servicio de ASADA Tronadora": "ASADA Tronadora service management",
        "Atención a usuarios de ASADA Tronadora": "ASADA Tronadora customer service",
        "Atención de averías en la red de agua potable": "Drinking water network repairs",
        "Protección del recurso hídrico de ASADA Tronadora": "ASADA Tronadora water resource protection",
        "Instalación de conexiones de agua potable": "Installing drinking water connections",
        "Uso responsable del agua": "Responsible water use"
    };
    const imgs = [...document.querySelectorAll("img[alt]")];
    const originalAlt = new Map(imgs.map(img => [img, img.getAttribute("alt")]));
    function updateExtras() {
        const en = document.documentElement.lang === "en";
        document.title = en ? "Services | ASADA Tronadora" : "Servicios | ASADA Tronadora";
        for (const [id, pair] of Object.entries(placeholders)) {
            const el = document.getElementById(id);
            if (el) el.placeholder = pair[en ? 1 : 0];
        }
        for (const [img, alt] of originalAlt) img.alt = en ? (altText[alt] || alt) : alt;
    }
    document.querySelectorAll(".language-btn").forEach(btn => {
        btn.addEventListener("click", updateExtras);
    });
    updateExtras();
})();


/* TRADUCIR EJEMPLO DEL NÚMERO DE PAJA */

(function () {
    const campo = document.getElementById("numeroPaja");
    if (!campo) return;

    function actualizarEjemplo() {
        const ingles = document.documentElement.lang === "en";

        campo.placeholder = ingles
            ? "Example: 1234"
            : "Ejemplo: 1234";
    }

    actualizarEjemplo();

    const observador = new MutationObserver(actualizarEjemplo);

    observador.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang"]
    });
})();



/* =====================================
   TRADUCIR OPCIONES DE URGENCIA
===================================== */

(function () {

    const selector = document.getElementById("fugaUrgencia");

    if (!selector) return;

    const opciones = Array.from(selector.options);

    const textos = [
        {
            es: "No estoy seguro",
            en: "I'm not sure"
        },
        {
            es: "Bajo: fuga pequeña",
            en: "Low: small leak"
        },
        {
            es: "Medio: pérdida constante de agua",
            en: "Medium: continuous water leak"
        },
        {
            es: "Alto: pérdida abundante de agua",
            en: "High: major water leak"
        }
    ];

    function actualizarUrgencia() {

        const ingles = document.documentElement.lang === "en";

        opciones.forEach((opcion, indice) => {

            if (!textos[indice]) return;

            opcion.textContent = ingles
                ? textos[indice].en
                : textos[indice].es;

        });

    }

    actualizarUrgencia();

    const observador = new MutationObserver(actualizarUrgencia);

    observador.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang"]
    });

})();

