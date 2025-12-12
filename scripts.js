
// --- CONFIGURACIÓN (EDITA AQUÍ) ---
const config = {
    clave: "junior", // La contraseña para entrar (ej: su cumple)
    textoRecuerdo: "Miren esa carita tan linda, es preciosa. Sigue adelante y nunca te rindas", // Texto de la Fase 2
    isMobile: false, // Se detecta automáticamente

    mensajes: [
        "Analizando tu sonrisa... Es perfecta ✨",
        "Midiendo inteligencia... Sobresaliente 🧠",
        "Detectando bondad... Nivel infinito 💛",
        "Calculando belleza... El sistema va a explotar 🤯",
        "Conclusión: Eres única."
    ]
};

// --- LÓGICA DEL SISTEMA ---

// 0. Detectar dispositivo móvil
function detectMobileDevice() {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    config.isMobile = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent.toLowerCase());
    return config.isMobile;
}

// 1. Loading inicial
window.onload = () => {
    detectMobileDevice();

    let bar = document.getElementById('loader');
    let width = 0;
    let interval = setInterval(() => {
        width += 2;
        bar.style.width = width + '%';
        if (width >= 100) {
            clearInterval(interval);
            nextPhase(1);
        }
    }, 50);

    // Cargar configuración personalizada
    document.getElementById('memory-text').innerText = config.textoRecuerdo;

    // Mejorar botón en móviles con event listeners adicionales
    if (config.isMobile) {
        const btnNo = document.getElementById('btnNo');
        btnNo.addEventListener('touchstart', moveButton);
        btnNo.addEventListener('click', moveButton);
    }
};

function nextPhase(num) {
    // Ocultar todas las fases
    document.querySelectorAll('.interface').forEach(el => el.classList.add('hidden'));
    // Mostrar la nueva
    document.getElementById(`phase-${num}`).classList.remove('hidden');
}

// 2. Música
let isPlaying = false;
function toggleMusic() {
    const audio = document.getElementById('bgMusic');
    if (isPlaying) {
        audio.pause();
        document.querySelector('.music-control').innerText = '🎵';
    } else {
        audio.play();
        document.querySelector('.music-control').innerText = '🔊';
    }
    isPlaying = !isPlaying;
}

// 3. Login
function checkPass() {
    const input = document.getElementById('passInput').value;
    if (input === config.clave) {
        nextPhase(2);
    } else {
        const msg = document.getElementById('error-msg');
        msg.classList.remove('hidden');
        msg.classList.add('animate__headShake');
        setTimeout(() => msg.classList.remove('animate__headShake'), 1000);
    }
}

// 4. Minijuego
let clicks = 0;
let timerStarted = false;

function clickHeart() {
    if (!timerStarted) startTimer();

    clicks++;
    document.getElementById('click-count').innerText = clicks;

    // Animación visual al clickear
    let btn = document.querySelector('.heart-btn');
    btn.style.transform = "scale(1.4)";
    setTimeout(() => btn.style.transform = "scale(1)", 100);

    if (clicks >= 10) {
        alert("¡Prueba superada! Eres rápida😏");
        startScanner();
    }
}

function startTimer() {
    timerStarted = true;
    let width = 100;
    let timer = setInterval(() => {
        width -= 1; // Velocidad del tiempo
        document.getElementById('timer-bar').style.width = width + '%';
        if (width <= 0 && clicks < 10) {
            clearInterval(timer);
            alert("¡Muy lento! Pero te daré otra oportunidad porque me gustas.");
            clicks = 0;
            width = 100;
            document.getElementById('click-count').innerText = 0;
            timerStarted = false;
        } else if (clicks >= 10) {
            clearInterval(timer);
        }
    }, 50); // Ajusta la velocidad aquí
}

// 5. Escáner
// REEMPLAZA TU FUNCIÓN startScanner POR ESTA:
function startScanner() {
    nextPhase(4);
    let percent = 0;
    const msgElement = document.getElementById('scan-msg');
    const totalMessages = config.mensajes.length;
    
    // Calcula cuándo cambiar el mensaje según cuántos tengas
    const changeInterval = 100 / totalMessages; 

    // intervalo un poco más lento (60ms) para que le dé tiempo a leer
    let interval = setInterval(() => {
        percent++;
        document.getElementById('scan-status').innerText = percent + "%";
        document.getElementById('scan-bar').style.width = percent + "%";
        
        // Lógica matemática para saber qué mensaje mostrar
        let messageIndex = Math.floor(percent / changeInterval);
        if (messageIndex >= totalMessages) messageIndex = totalMessages - 1;
        
        // Solo actualizamos si el texto cambia (para efectos visuales)
        if (msgElement.innerText !== config.mensajes[messageIndex]) {
            msgElement.style.opacity = 0; // Desvanece
            setTimeout(() => {
                msgElement.innerText = config.mensajes[messageIndex];
                msgElement.style.opacity = 1; // Aparece
            }, 150);
        }

        if(percent >= 100) {
            clearInterval(interval);
            setTimeout(() => nextPhase(5), 1500); // Pausa final antes de pasar
        }
    }, 60); 
}

// 6. Botón Escurridizo
function moveButton() {
    const btn = document.getElementById('btnNo');
    const rect = btn.parentElement.getBoundingClientRect();

    // Limites seguros para mantener el botón visible
    const maxX = Math.min(150, window.innerWidth / 4);
    const maxY = Math.min(100, window.innerHeight / 6);

    const x = (Math.random() - 0.10) * maxX;
    const y = (Math.random() - 0.10) * maxY;

    btn.style.transform = `translate(${x}px, ${y}px)`;
}

// 7. Final
function acceptLove() {
    nextPhase(6);

    // Efecto Confeti Masivo
    var duration = 5 * 1000;
    var end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 }
        });
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 }
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}
