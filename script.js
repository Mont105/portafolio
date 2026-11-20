// Formulario de contacto: abre el cliente de correo del visitante con el mensaje ya armado.
const formulario = document.querySelector(".formulario-contacto");

if (formulario) {
    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const datos = new FormData(formulario);
        const selector = formulario.querySelector("#asunto");
        const asunto = selector.options[selector.selectedIndex].text;
        const cuerpo = `${datos.get("mensaje")}\n\n${datos.get("nombre")}\n${datos.get("email")}`;

        const enlace = `mailto:${formulario.dataset.destino}`
            + `?subject=${encodeURIComponent("Portafolio: " + asunto)}`
            + `&body=${encodeURIComponent(cuerpo)}`;

        window.location.href = enlace;
    });
}
