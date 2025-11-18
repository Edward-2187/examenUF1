const characters = [
    { name: "Mario", img: "img/marios.webp" },
    { name: "Sonic", img: "img/sonic.jpg" },
    { name: "Pikachu", img: "img/pikachu.jpg" },
    { name: "tortuga ninja", img: "img/tortuga ninjas.webp" },
    { name: "donkey kong", img: "img/donkey-kong-juegos.jpg" }
];

// Variables del juego
let currentQuestion = 0;
let score = 0;

// Elementos del DOM
const imgElement = document.getElementById("character-img");
const optionButtons = document.querySelectorAll(".option-btn");
const message = document.getElementById("message");
const scoreText = document.getElementById("score");


// Función para cargar una pregunta
function loadQuestion() {
    message.textContent = "";
    message.className = "";

    const character = characters[currentQuestion];
    imgElement.src = character.img;

    // Crear opciones aleatorias
    let options = [character.name];
    while (options.length < 3) {
        let randomName = characters[Math.floor(Math.random() * characters.length)].name;
        if (!options.includes(randomName)) {
            options.push(randomName);
        }
    }

    // Mezclar opciones
    options.sort(() => Math.random() - 0.5);

    // Asignarlas a los botones
    optionButtons.forEach((button, i) => {
        button.textContent = options[i];
        button.onclick = () => checkAnswer(options[i], character.name);
    });
}

// Comprobar respuesta
function checkAnswer(selected, correct) {
    if (selected === correct) {
        message.textContent = "✅ ¡Correcto!";
        message.classList.add("correct");
        score++;
    } else {
        message.textContent = `❌ Incorrecto. Era ${correct}`;
        message.classList.add("incorrect");
    }

    // Pasar a la siguiente pregunta después de 1 segundo
    setTimeout(() => {
        currentQuestion++;

        if (currentQuestion < 5) {
            loadQuestion();
        } else {
            endGame();
        }
    }, 1000);
}

function endGame() {
    document.getElementById("game").classList.add("hidden");
    scoreText.classList.remove("hidden");
    scoreText.textContent = `Has acertado ${score} de 5 personajes.`;
}

// Iniciar el juego
loadQuestion();



// -----------------------------------------
// GAME OVER
// -----------------------------------------
function gameOver() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "red";
    ctx.font = "50px Arial";
    ctx.textAlign = "center";
    ctx.fillText("GAME OVER", canvas.width / 2, canvas.height / 2);
    ctx.fillText(`Rebotes: ${rebotes}`, canvas.width / 2, canvas.height / 2 + 60);
}
