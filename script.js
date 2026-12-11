const heroVideo = document.getElementById("heroVideo");

if (heroVideo) {
    heroVideo.muted = true;
    heroVideo.defaultMuted = true;
    heroVideo.setAttribute("muted", "");
    heroVideo.setAttribute("playsinline", "");

    const startBackgroundVideo = async () => {
        try {
            await heroVideo.play();
        } catch (error) {
            console.warn("El navegador bloqueó la reproducción automática del video:", error);
        }
    };

    heroVideo.addEventListener("loadeddata", startBackgroundVideo, { once: true });
    heroVideo.addEventListener("canplay", startBackgroundVideo, { once: true });
    heroVideo.addEventListener("error", () => {
        console.error("No se pudo cargar el video: ./assets/mp444444.mp4", heroVideo.error);
    });

    if (heroVideo.readyState >= 2) {
        startBackgroundVideo();
    } else {
        heroVideo.load();
    }
}

const registerForm = document.getElementById("registerForm");
const formMessage = document.getElementById("formMessage");

if (registerForm && formMessage) {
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

        if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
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
}

function showMessage(message, type) {
    if (!formMessage) return;
    formMessage.textContent = message;
    formMessage.className = "form-message " + type;
}
