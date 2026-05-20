const alto = document.getElementById("alto");
const ancho = document.getElementById("ancho");
const color = document.getElementById("color");

const figura = document.getElementById("figura");

const radius = document.getElementById("radius");

const anchoborde = document.getElementById("anchoborde");
const colorborde = document.getElementById("colorborde");
const tipoborde = document.getElementById("tipoborde");

const sombra = document.getElementById("sombra");
const sombrx = document.getElementById("sombrx");
const sombry = document.getElementById("sombry");

/* FUNCION SOMBRA */
function actualizarSombra() {

    figura.style.boxShadow =
        sombrx.value + "px " +
        sombry.value + "px " +
        sombra.value + "px rgba(0,0,0,0.6)";

    document.getElementById("vsombra").innerHTML = sombra.value;
    document.getElementById("vsombrx").innerHTML = sombrx.value;
    document.getElementById("vsombry").innerHTML = sombry.value;
}

/* ALTO */
alto.oninput = () => {

    figura.style.height = alto.value + "px";

    document.getElementById("valto").innerHTML = alto.value;
}

/* ANCHO */
ancho.oninput = () => {

    figura.style.width = ancho.value + "px";

    document.getElementById("vancho").innerHTML = ancho.value;
}

/* COLOR */
color.oninput = () => {

    figura.style.backgroundColor = color.value;
}

/* RADIUS */
radius.oninput = () => {

    figura.style.borderRadius = radius.value + "%";

    document.getElementById("vradio").innerHTML = radius.value;
}

/* ANCHO BORDE */
anchoborde.oninput = () => {

    figura.style.borderWidth = anchoborde.value + "px";

    document.getElementById("vanchoborde").innerHTML = anchoborde.value;
}

/* COLOR BORDE */
colorborde.oninput = () => {

    figura.style.borderColor = colorborde.value;
}

/* TIPO BORDE */
tipoborde.onchange = () => {

    figura.style.borderStyle = tipoborde.value;
}

/* SOMBRA */
sombra.oninput = actualizarSombra;

/* EJE X */
sombrx.oninput = actualizarSombra;

/* EJE Y */
sombry.oninput = actualizarSombra;