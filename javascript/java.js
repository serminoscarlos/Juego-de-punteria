// declaracion de variable, capturamos los elementos por su ID
const objetivo = document.getElementById("objetivo");
const pantalla = document.getElementById("pantalla");
const textoPuntos = document.getElementById("Puntos");
const textoVidas = document.getElementById("vidas"); 

// contadores
let puntos = 0;
let vidas = 3;

// función de feedback de daño (pantalla roja)
function feedbackDanio() {
    pantalla.style.backgroundColor = "rgba(255, 0, 0, 0.4)";

    setTimeout(() => {
        pantalla.style.backgroundColor = "";
    }, 200);
}

// Definición de la función de movimiento
function mover() {
    const x = Math.floor(Math.random() * (pantalla.offsetWidth - 100)); 
    const y = Math.floor(Math.random() * (pantalla.offsetHeight - 100));

    // asignamos las coordenadas al estilo del elemento
    objetivo.style.left = x + "px";
    objetivo.style.top = y + "px";
}

// bucle de tiempo
setInterval(mover, 1000);

// contador de puntos
objetivo.addEventListener("click", function(evento) {
    evento.stopPropagation(); // evita perder vida al hacer click en el objetivo

    puntos = puntos + 1;
    textoPuntos.innerText = puntos;

    mover(); 
}); 

// contador de vidas
pantalla.addEventListener("click", function() {
    vidas = vidas - 1;
    textoVidas.innerText = vidas;

    feedbackDanio(); // 

    if (vidas === 0) {
        alert("Game Over! Has perdido todas tus vidas.");
        
        puntos = 0;
        vidas = 3;

        textoPuntos.innerText = puntos;
        textoVidas.innerText = vidas;

        location.reload(); // reinicio
    }
});
