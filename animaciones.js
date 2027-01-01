document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // ELEMENTOS DE LA PÁGINA
    // ==========================================

    const starsContainer = document.getElementById("stars");
    const shootingContainer = document.getElementById("shooting-stars");

    const welcomeScreen = document.getElementById("welcomeScreen");
    const letterScreen = document.getElementById("letterScreen");

    const startButton = document.getElementById("startButton");

    const musicButton = document.getElementById("musicButton");
    const backgroundMusic = document.getElementById("backgroundMusic");

    const letterContent = document.getElementById("letterContent");

    // ==========================================
    // CREAR MUCHAS ESTRELLAS
    // ==========================================

    function createStars() {

        starsContainer.innerHTML = "";

        const totalStars = 220;

        for (let i = 0; i < totalStars; i++) {

            const star = document.createElement("span");

            star.classList.add("star");

            const size = Math.random() * 3 + 1;

            star.style.width = `${size}px`;
            star.style.height = `${size}px`;

            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 100}%`;

            star.style.setProperty(
                "--duration",
                `${Math.random() * 4 + 2}s`
            );

            star.style.animationDelay = `${Math.random() * 5}s`;

            starsContainer.appendChild(star);
        }
    }

    createStars();

    // ==========================================
    // ESTRELLAS FUGACES
    // ==========================================

    function createShootingStar() {

        const shootingStar = document.createElement("span");

        shootingStar.classList.add("shooting-star");

        shootingStar.style.left = `${Math.random() * 100}%`;
        shootingStar.style.top = `${Math.random() * 65}%`;

        shootingContainer.appendChild(shootingStar);

        setTimeout(() => {
            shootingStar.remove();
        }, 2000);
    }

    setInterval(createShootingStar, 1800);

    // ==========================================
    // CUENTA REGRESIVA PARA EL 2027
    // ==========================================

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    const countdownElement = document.getElementById("countdown");
    const newYearMessage = document.getElementById("newYearMessage");

    // Medianoche del 1 de enero de 2027, hora local
    const newYearDate = new Date(2027, 0, 1, 0, 0, 0);

    function updateCountdown() {

        const now = new Date();

        const difference = newYearDate.getTime() - now.getTime();

        if (difference <= 0) {

            countdownElement.innerHTML = `
                <div class="time-box new-year-box">
                    <span>2027</span>
                    <small>¡Feliz Año Nuevo!</small>
                </div>
            `;

            newYearMessage.textContent =
                "¡Que este nuevo año esté lleno de cosas bonitas! ♡";

            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));

        const hours = Math.floor(
            (difference / (1000 * 60 * 60)) % 24
        );

        const minutes = Math.floor(
            (difference / (1000 * 60)) % 60
        );

        const seconds = Math.floor(
            (difference / 1000) % 60
        );

        daysElement.textContent = String(days).padStart(2, "0");
        hoursElement.textContent = String(hours).padStart(2, "0");
        minutesElement.textContent = String(minutes).padStart(2, "0");
        secondsElement.textContent = String(seconds).padStart(2, "0");
    }

    updateCountdown();

    setInterval(updateCountdown, 1000);

    // ==========================================
    // MÚSICA DE INTERSTELLAR
    // ==========================================

    backgroundMusic.volume = 0.45;

    let musicIsPlaying = false;

    async function playMusic() {

        try {

            await backgroundMusic.play();

            musicIsPlaying = true;

            musicButton.innerHTML = "♫ Pausar música";

        } catch (error) {

            musicIsPlaying = false;

            musicButton.innerHTML = "♫ Activar música";

            console.log(
                "El navegador necesita una interacción para reproducir música.",
                error
            );
        }
    }

    function pauseMusic() {

        backgroundMusic.pause();

        musicIsPlaying = false;

        musicButton.innerHTML = "♫ Activar música";
    }

    // Intentar reproducir al entrar en la página.
    // Chrome puede bloquearlo hasta que el usuario interactúe.

    playMusic();

    // El botón permite activar o pausar la canción.

    musicButton.addEventListener("click", async () => {

        if (musicIsPlaying) {

            pauseMusic();

        } else {

            await playMusic();

        }
    });

    // Actualizar el botón si el audio se detiene o termina.

    backgroundMusic.addEventListener("pause", () => {

        musicIsPlaying = false;

        musicButton.innerHTML = "♫ Activar música";
    });

    backgroundMusic.addEventListener("play", () => {

        musicIsPlaying = true;

        musicButton.innerHTML = "♫ Pausar música";
    });

    // ==========================================
    // APARICIÓN LENTA DE LAS PALABRAS
    // ==========================================

    function revealLetter() {

        const paragraphs = letterContent.querySelectorAll("p");

        let totalDelay = 0;

        paragraphs.forEach((paragraph, paragraphIndex) => {

            const originalText = paragraph.textContent.trim();

            const words = originalText.split(/\s+/);

            paragraph.textContent = "";

            words.forEach((word, wordIndex) => {

                const wordSpan = document.createElement("span");

                wordSpan.classList.add("letter-word");

                wordSpan.textContent = word;

                wordSpan.style.animationDelay = `${totalDelay}s`;

                paragraph.appendChild(wordSpan);

                if (wordIndex < words.length - 1) {
                    paragraph.appendChild(
                        document.createTextNode(" ")
                    );
                }

                // Ritmo suave de aparición.
                totalDelay += 0.075;
            });

            // Una pequeña pausa entre párrafos.
            totalDelay += paragraphIndex === 0 ? 0.65 : 0.8;

        });
    }

    // ==========================================
    // ABRIR LA CARTA
    // ==========================================

    startButton.addEventListener("click", () => {

        welcomeScreen.classList.add("hidden");

        letterScreen.classList.remove("hidden");

        revealLetter();

        // Lanzar fuegos artificiales al abrir la carta.
        for (let i = 0; i < 5; i++) {

            setTimeout(() => {
                launchFirework();
            }, i * 650);

        }

        // Intentar iniciar la música después del clic.
        if (!musicIsPlaying) {
            playMusic();
        }

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    // ==========================================
    // FUEGOS ARTIFICIALES
    // ==========================================

    const canvas = document.getElementById("fireworks");

    const ctx = canvas.getContext("2d");

    let particles = [];

    function resizeCanvas() {

        const pixelRatio = window.devicePixelRatio || 1;

        canvas.width = window.innerWidth * pixelRatio;
        canvas.height = window.innerHeight * pixelRatio;

        ctx.setTransform(
            pixelRatio,
            0,
            0,
            pixelRatio,
            0,
            0
        );
    }

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    function launchFirework() {

        const x = Math.random() * window.innerWidth;

        const y = Math.random() * (window.innerHeight * 0.65);

        const particleCount = 65 + Math.floor(Math.random() * 35);

        const hue = Math.floor(Math.random() * 360);

        for (let i = 0; i < particleCount; i++) {

            const angle = (Math.PI * 2 * i) / particleCount;

            const speed = Math.random() * 4 + 1.5;

            particles.push({

                x: x,
                y: y,

                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,

                alpha: 1,

                size: Math.random() * 2.5 + 1,

                color: `hsl(${hue}, 100%, ${65 + Math.random() * 20}%)`

            });
        }
    }

    function animateFireworks() {

        ctx.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );

        particles.forEach((particle) => {

            particle.x += particle.vx;
            particle.y += particle.vy;

            particle.vy += 0.025;

            particle.vx *= 0.99;
            particle.vy *= 0.99;

            particle.alpha -= 0.009;

            if (particle.alpha < 0) {
                particle.alpha = 0;
            }

            ctx.globalAlpha = particle.alpha;

            ctx.beginPath();

            ctx.fillStyle = particle.color;

            ctx.arc(
                particle.x,
                particle.y,
                particle.size,
                0,
                Math.PI * 2
            );

            ctx.fill();

        });

        ctx.globalAlpha = 1;

        particles = particles.filter(
            particle => particle.alpha > 0
        );

        requestAnimationFrame(animateFireworks);
    }

    animateFireworks();

    // Fuegos artificiales periódicos.

    setInterval(() => {

        launchFirework();

    }, 2300);

    // Primeros fuegos artificiales al cargar.

    setTimeout(launchFirework, 1000);
    setTimeout(launchFirework, 1800);

});