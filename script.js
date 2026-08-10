/* =====================================================
   NAVEGACIÓN DEL CURSO
===================================================== */

const pages = document.querySelectorAll(".page");
const startBtn = document.getElementById("startBtn");


/* =====================================================
   MOSTRAR PÁGINA
===================================================== */

function showPage(index) {

    if (index < 0 || index >= pages.length) {
        return;
    }

    pages.forEach(page => {
        page.classList.remove("active");
    });

    pages[index].classList.add("active");

}


/* =====================================================
   BOTÓN COMENZAR CURSO
===================================================== */

if (startBtn) {

    startBtn.addEventListener("click", () => {

        showPage(1);

    });

}


/* =====================================================
   BOTONES CONTINUAR
===================================================== */

const nextButtons = document.querySelectorAll(".nextBtn");


nextButtons.forEach(button => {

    button.addEventListener("click", () => {

        /*
        Buscamos cuál es la página que está activa
        */

        const paginaActual =
            Array.from(pages).findIndex(page =>
                page.classList.contains("active")
            );


        /*
        Pasamos a la siguiente página
        */

        if (paginaActual !== -1) {

            showPage(paginaActual + 1);

        }

    });

});


/* =====================================================
   ACTORES DEL ABUSO SEXUAL
===================================================== */

const actorPanel =
    document.getElementById("actorPanel");

const actorCards =
    document.querySelectorAll(".actor-card");

const actoresVisitados =
    new Set();


/* =====================================================
   ACTIVAR TARJETA
===================================================== */

function activarTarjeta(actor, tarjeta) {

    /*
    Quitamos la clase activa de todas
    */

    actorCards.forEach(card => {

        card.classList.remove("active");

    });


    /*
    Activamos solamente la tarjeta seleccionada
    */

    if (tarjeta) {

        tarjeta.classList.add("active");

    }


    /*
    Guardamos el actor como visitado
    */

    actoresVisitados.add(actor);


    /*
    Cuando las cuatro tarjetas hayan sido vistas,
    habilitamos el botón Continuar
    */

    if (actoresVisitados.size === 4) {

        const botones =
            document.querySelectorAll(".nextBtn");

        /*
        El botón de Actores es el segundo
        botón de continuar del curso
        */

        const botonActores = botones[1];

        if (botonActores) {

            botonActores.disabled = false;

            botonActores.textContent =
                "Continuar ✓";

        }

    }

}


/* =====================================================
   MOSTRAR INFORMACIÓN DEL ACTOR
===================================================== */

function mostrarActor(actor, tarjeta) {

    /*
    Activamos la tarjeta seleccionada
    */

    activarTarjeta(actor, tarjeta);


    /*
    Mostramos la información
    */

    switch (actor) {


        /* =========================
           ABUSADOR
        ========================= */

        case "abusador":

            actorPanel.innerHTML = `

                <div class="panel-icon">

                    <i class="fas fa-user"></i>

                </div>

                <h2>
                    El abusador
                </h2>

                <p>

                    Persona que, teniendo una posición
                    de poder, voluntariamente y con el
                    fin de alcanzar estimulación sexual
                    para sí misma o para otras personas,
                    lleva al niño, niña o adolescente a
                    participar en situaciones sexuales
                    sin su consentimiento o aceptadas
                    bajo presión.

                </p>

            `;

            break;


        /* =========================
           VÍCTIMA
        ========================= */

        case "victima":

            actorPanel.innerHTML = `

                <div class="panel-icon">

                    <i class="fas fa-child"></i>

                </div>

                <h2>
                    La víctima
                </h2>

                <p>

                    Persona que sufre el abuso sexual
                    y que se encuentra en una situación
                    de dependencia, vulnerabilidad
                    o indefensión.

                </p>

            `;

            break;


        /* =========================
           VÍCTIMA SECUNDARIA
        ========================= */

        case "secundaria":

            actorPanel.innerHTML = `

                <div class="panel-icon">

                    <i class="fas fa-user-group"></i>

                </div>

                <h2>
                    Víctima secundaria
                </h2>

                <p>

                    Persona que, sin haber sufrido
                    directamente el abuso sexual,
                    experimenta consecuencias emocionales,
                    familiares o sociales derivadas
                    de la situación. Puede tratarse
                    de familiares, cuidadores o personas
                    cercanas a la víctima.

                </p>

            `;

            break;


        /* =========================
           CÓMPLICE
        ========================= */

        case "complice":

            actorPanel.innerHTML = `

                <div class="panel-icon">

                    <i class="fas fa-user-secret"></i>

                </div>

                <h2>
                    El cómplice
                </h2>

                <p>

                    Persona que conoce o sospecha del
                    abuso sexual antes, durante o después
                    de ocurrido, y no interviene para
                    evitarlo, disminuir sus efectos o
                    denunciarlo ante las autoridades
                    competentes.

                </p>

            `;

            break;

    }

}
/* =====================================================
   QUIZ - FORMAS DE ABUSO
===================================================== */

function responderForma(boton, correcta) {

    const botones =
        document.querySelectorAll(".respuesta-forma");


    botones.forEach(b => {

        b.disabled = true;

    });


    if (correcta) {

        boton.style.background = "#006b1f";
        boton.style.color = "white";

        setTimeout(() => {

            alert("✅ ¡Muy bien! Respuesta correcta.");

        }, 200);


    } else {

        boton.style.background = "#d62828";
        boton.style.color = "white";

        setTimeout(() => {

            alert(
                "❌ No es correcto. Recuerda que el abuso sexual también puede presentarse sin contacto físico."
            );

        }, 200);

    }

}
/* =====================================================
   FALSAS CREENCIAS
===================================================== */

function mostrarMito(tarjeta) {

    tarjeta.classList.toggle("mostrado");

}


/* =====================================================
   QUIZ - FALSAS CREENCIAS
===================================================== */

function responderMito(boton, correcta) {

    const botones =
        document.querySelectorAll(".respuesta-mito");


    botones.forEach(b => {

        b.disabled = true;

    });


    if (correcta) {

        boton.style.background = "#006b1f";

        boton.style.color = "white";


        setTimeout(() => {

            alert("✅ ¡Muy bien! Respuesta correcta.");

        }, 200);


    } else {

        boton.style.background = "#d62828";

        boton.style.color = "white";


        setTimeout(() => {

            alert(
                "❌ Respuesta incorrecta. Recuerda que la responsabilidad del abuso nunca corresponde a la víctima."
            );

        }, 200);

    }

}
/* =====================================================
   EVALUACIÓN FINAL
===================================================== */

function calcularResultado(){

    let puntaje = 0;

    const totalPreguntas = 5;


    // Recorrer las 5 preguntas

    for(let i = 1; i <= totalPreguntas; i++){

        const respuesta =
            document.querySelector(`input[name="p${i}"]:checked`);

        // Si no respondió una pregunta

        if(!respuesta){

            alert(
                "⚠️ Por favor responde todas las preguntas antes de finalizar la evaluación."
            );

            return;

        }


        // Sumar respuesta correcta

        puntaje += Number(respuesta.value);

    }


    // Calcular porcentaje

    const porcentaje =
        Math.round((puntaje / totalPreguntas) * 100);


    const resultado =
        document.getElementById("resultadoEvaluacion");


    resultado.style.display = "block";


    // APROBADO

    if(porcentaje >= 80){

        resultado.innerHTML = `

            <h2>🎉 ¡Felicitaciones!</h2>

            <div class="nota">
                ${porcentaje}%
            </div>

            <p>
                Obtuviste <strong>${puntaje} de ${totalPreguntas}</strong>
                respuestas correctas.
            </p>

            <p>
                Has demostrado una buena comprensión de los
                conceptos fundamentales para promover ambientes
                sanos y protegidos.
            </p>

            <button
                class="btn-finalizar-curso"
                onclick="finalizarCurso()">

                Finalizar curso ✓

            </button>

        `;

    }

    // NO APROBADO

    else{

        resultado.innerHTML = `

            <h2>📚 Puedes intentarlo nuevamente</h2>

            <div class="nota">
                ${porcentaje}%
            </div>

            <p>
                Obtuviste <strong>${puntaje} de ${totalPreguntas}</strong>
                respuestas correctas.
            </p>

            <p>
                Te recomendamos revisar nuevamente los contenidos
                del curso y volver a realizar la evaluación.
            </p>

            <button
                class="btn-finalizar-curso"
                onclick="reiniciarEvaluacion()">

                Intentar nuevamente ↻

            </button>

        `;

    }


    // Llevar al resultado

    resultado.scrollIntoView({

        behavior:"smooth",

        block:"center"

    });

}


/* =====================================================
   REINICIAR EVALUACIÓN
===================================================== */

function reiniciarEvaluacion(){

    const formulario =
        document.querySelectorAll(
            '.pregunta-final input'
        );


    formulario.forEach(input => {

        input.checked = false;

    });


    const resultado =
        document.getElementById("resultadoEvaluacion");


    resultado.style.display = "none";


    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}


/* =====================================================
   FINALIZAR CURSO
===================================================== */

function finalizarCurso(){

    document.querySelector(".evaluacion").innerHTML = `

        <div class="resultado-evaluacion"
             style="display:block;">

            <div style="font-size:70px;">
                🎉
            </div>

            <h2>
                ¡Curso finalizado!
            </h2>

            <p>
                Has completado satisfactoriamente el curso
                <strong>Ambientes Sanos y Protegidos</strong>.
            </p>

            <p>
                Gracias por participar y contribuir a la
                construcción de espacios seguros y protectores
                para niños, niñas y adolescentes.
            </p>

        </div>

    `;

}