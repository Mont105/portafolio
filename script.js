// Idioma: inglés por defecto, con selector EN/ES. Cada elemento traducible guarda su texto en español en data-es.
const botonesIdioma = document.querySelectorAll(".idioma-boton");
const descripcionMeta = document.querySelector('meta[name="description"]');
const descripciones = {
    en: "Portfolio of a cybersecurity student: Python automation, malware analysis and web development.",
    es: "Portafolio de un estudiante de Ciberseguridad: automatización con Python, análisis de malware y desarrollo web.",
};
let idioma = "en";

function aplicarIdioma(lang) {
    idioma = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-es]").forEach((el) => {
        if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
        el.innerHTML = lang === "es" ? el.dataset.es : el.dataset.en;
    });

    document.querySelectorAll("[data-es-placeholder]").forEach((el) => {
        if (el.dataset.enPlaceholder === undefined) el.dataset.enPlaceholder = el.placeholder;
        el.placeholder = lang === "es" ? el.dataset.esPlaceholder : el.dataset.enPlaceholder;
    });

    document.querySelectorAll("[data-es-alt]").forEach((el) => {
        if (el.dataset.enAlt === undefined) el.dataset.enAlt = el.alt;
        el.alt = lang === "es" ? el.dataset.esAlt : el.dataset.enAlt;
    });

    if (descripcionMeta) descripcionMeta.content = descripciones[lang];

    botonesIdioma.forEach((boton) => {
        const activo = boton.dataset.lang === lang;
        boton.classList.toggle("activo", activo);
        boton.setAttribute("aria-pressed", String(activo));
    });

    try {
        localStorage.setItem("idioma", lang);
    } catch (e) {
        // sin almacenamiento disponible: el idioma solo dura mientras la página esté abierta
    }
}

botonesIdioma.forEach((boton) => {
    boton.addEventListener("click", () => aplicarIdioma(boton.dataset.lang));
});

try {
    if (localStorage.getItem("idioma") === "es") aplicarIdioma("es");
} catch (e) {
    // se queda en inglés
}

// Formulario de contacto: abre el cliente de correo del visitante con el mensaje ya armado.
const formulario = document.querySelector(".formulario-contacto");

if (formulario) {
    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const datos = new FormData(formulario);
        const selector = formulario.querySelector("#asunto");
        const asunto = selector.options[selector.selectedIndex].text;
        const cuerpo = `${datos.get("mensaje")}\n\n${datos.get("nombre")}\n${datos.get("email")}`;
        const prefijo = idioma === "es" ? "Portafolio: " : "Portfolio: ";

        const enlace = `mailto:${formulario.dataset.destino}`
            + `?subject=${encodeURIComponent(prefijo + asunto)}`
            + `&body=${encodeURIComponent(cuerpo)}`;

        window.location.href = enlace;
    });
}
