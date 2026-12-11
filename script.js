

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");
const heroVideo = document.getElementById("heroVideo");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuToggle.textContent = navLinks.classList.contains("active")
        ? "✕"
        : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});


// REPRODUCCIÓN DEL VIDEO DE FONDO
if (heroVideo) {
    heroVideo.muted = true;
    heroVideo.defaultMuted = true;

    const startBackgroundVideo = () => {
        const playRequest = heroVideo.play();
        if (playRequest && typeof playRequest.catch === "function") {
            playRequest.catch(error => {
                console.warn("No se pudo iniciar automáticamente el video:", error);
            });
        }
    };

    if (heroVideo.readyState >= 2) {
        startBackgroundVideo();
    } else {
        heroVideo.addEventListener("canplay", startBackgroundVideo, { once: true });
    }

    heroVideo.addEventListener("error", () => {
        console.error("No se pudo cargar ./assets/fondo.mp4. Verifica el archivo y su codificación.");
    });
}

const registerForm = document.getElementById("registerForm");
const formMessage = document.getElementById("formMessage");

registerForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const privacy = document.getElementById("privacy").checked;

    formMessage.className = "form-message";

    if (name.length < 2) {
        showMessage("Ingresa un nombre válido.", "error");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showMessage("Ingresa un correo electrónico válido.", "error");
        return;
    }

    if (!privacy) {
        showMessage("Debes aceptar el tratamiento de tus datos.", "error");
        return;
    }

    showMessage(
        "¡Gracias, " + name + "! Tu registro de demostración fue completado.",
        "success"
    );

    registerForm.reset();
});

function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = "form-message " + type;
}
