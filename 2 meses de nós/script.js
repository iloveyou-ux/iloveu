// A senha correta (Data: 16/08/2025)
const CORRECT_PASSWORD = "16082025";
let attemptCount = 0;
const MAX_ATTEMPTS = 3;

// Elementos do DOM
const lockContainer = document.getElementById('lock-container');
const lovePortal = document.getElementById('love-portal');
const passwordInput = document.getElementById('password-input');
const submitButton = document.getElementById('submit-button');
const mainMessage = document.getElementById('main-message');
const lockIcon = document.getElementById('lock-icon');
const padlockDiv = document.getElementById('padlock');
const feedbackText = document.getElementById('feedback-text');
const lockParticlesContainer = document.getElementById('lock-particles-container');
const togglePassword = document.getElementById('toggle-password');
const loveLetterContainer = document.getElementById('love-letter');

// Variáveis de intervalo para as partículas
let particleInterval;
let portalParticleInterval;

// Parágrafos da carta (para o fade-in)
const paragraphs = [
    document.getElementById('p1'),
    document.getElementById('p2'),
    document.getElementById('p3'),
    document.getElementById('p4'),
    document.getElementById('p5')
];

// ---------------- Lógica do Olho (Toggle de Senha) ----------------
togglePassword.addEventListener('click', function() {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    this.classList.toggle('fa-eye');
    this.classList.toggle('fa-eye-slash');
});

// ---------------- Lógica de Transição e Carta ----------------
function openPortal() {
    lockIcon.style.animation = 'none';
    lockContainer.style.opacity = 0;
    clearInterval(particleInterval);

    setTimeout(() => {
        lockContainer.style.display = 'none';
        lovePortal.classList.add('active');

        const iframe = document.getElementById('youtube-embed');
        // Tenta iniciar o autoplay (pode ser bloqueado por navegadores)
        iframe.src = iframe.src.replace('autoplay=0', 'autoplay=1'); 

        startLetterReveal();
        startPortalSideParticles();
    }, 1000);
}

// Fade-in dos parágrafos
function startLetterReveal() {
    let delay = 0;
    const interval = 2500; // 2.5 segundos
    paragraphs.forEach((p) => {
        setTimeout(() => { p.style.opacity = 1; }, delay);
        delay += interval;
    });
    // O p5 (último parágrafo) começa com 10000ms de atraso.
    // As animações fofas no CSS (assinatura e explosão) estão sincronizadas para 9s/10s.
}

// ---------------- Lógica do Cadeado com Feedbacks e Shake ----------------
const feedbackMessages = [
    "PENSA DIREITO :p",
    "DE NOVO?? >:(",
    "VOCÊ ESTÁ TIRANDO TODO O ROMANTISMO 💔"
];

function handlePasswordSubmit() {
    const enteredPassword = passwordInput.value.trim();
    passwordInput.value = '';

    if (enteredPassword === CORRECT_PASSWORD) {
        mainMessage.textContent = "Coração Destrancado! ✨";
        submitButton.disabled = true;
        padlockDiv.classList.remove('shake');
        feedbackText.style.opacity = 0;
        openPortal();
    } else {
        attemptCount++;
        padlockDiv.classList.add('shake');
        setTimeout(() => padlockDiv.classList.remove('shake'), 500);

        if (attemptCount <= MAX_ATTEMPTS) {
            const message = feedbackMessages[attemptCount - 1];
            mainMessage.textContent = 'Oops! Senha Errada.';
            feedbackText.textContent = message;
            feedbackText.style.opacity = 1;
        } else {
            feedbackText.textContent = "Tenta de novo, mas com carinho! sz";
            mainMessage.textContent = 'Ainda não...';
            feedbackText.style.opacity = 1;
        }
    }
}

// ---------------- Lógica dos Corações Flutuantes (Partículas) ----------------

// Corações do Cadeado (originais)
function createLockParticle() {
    const heart = document.createElement('i');
    heart.classList.add('fas', 'fa-heart', 'heart-particle-lock');

    const size = Math.random() * 15 + 8;
    heart.style.fontSize = `${size}px`;

    heart.style.left = `${Math.random() * 100}%`;
    heart.style.top = `${Math.random() * 100}%`;

    heart.style.animationDuration = `${Math.random() * 4 + 3}s`;
    heart.style.animationDelay = `${Math.random() * 3}s`;

    lockParticlesContainer.appendChild(heart);

    heart.addEventListener('animationend', () => {
        heart.remove();
    });
}

function startLockParticles() {
    particleInterval = setInterval(createLockParticle, 500);
}

// ----------- CORAÇÕES EM TELA CHEIA -----------

function createSidePortalParticle() {
    const heart = document.createElement('i');
    heart.classList.add('fas', 'fa-heart', 'heart-particle-portal');

    const size = Math.random() * 16 + 10;
    heart.style.fontSize = `${size}px`;

    const hue = Math.random() * 30 + 330;
    heart.style.color = `hsl(${hue}, 80%, 70%)`;

    // Posiciona o coração aleatoriamente em 100% da largura
    const offsetX = Math.random() * 100;
    heart.style.left = `${offsetX}vw`; 

    // Posição vertical inicial (começa embaixo da área visível)
    heart.style.top = `calc(100vh + ${Math.random() * 40}px)`; 

    // Define var CSS para movimento X aleatório (pequeno)
    heart.style.setProperty('--random-x', `${(Math.random() - 0.5) * 40}px`);

    heart.style.animationDuration = `${Math.random() * 6 + 6}s`;
    heart.style.animationDelay = `${Math.random() * 3}s`;

    // Adiciona ao love-portal
    lovePortal.appendChild(heart);

    // remove quando terminar animação
    heart.addEventListener('animationend', () => heart.remove());
}

// inicia geração contínua em tela cheia
function startPortalSideParticles() {
    // cria inicialmente alguns para preencher visual
    for (let i = 0; i < 6; i++) {
        setTimeout(createSidePortalParticle, i * 300);
    }
    portalParticleInterval = setInterval(createSidePortalParticle, 500); 
}

// ---------------- Inicialização ----------------

startLockParticles();

submitButton.addEventListener('click', handlePasswordSubmit);

passwordInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') handlePasswordSubmit();
});