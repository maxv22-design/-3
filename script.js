/*
 * PERSONALIZACIÓN RÁPIDA
 * Para recibir respuestas por correo, crea una cuenta en https://www.emailjs.com/
 * y completa los tres valores de emailConfig. En tu plantilla EmailJS usa:
 * {{answer}}, {{responded_at}}, {{from_name}} y {{to_name}}.
 */
const siteConfig = {
  herName: "Amanda",
  yourName: "Maximiliano",
  specialDate: "10 de diciembre de 2026",
  emailConfig: {
    enabled: false,
    publicKey: "PEGA_AQUI_TU_PUBLIC_KEY",
    serviceId: "PEGA_AQUI_TU_SERVICE_ID",
    templateId: "PEGA_AQUI_TU_TEMPLATE_ID"
  }
};

const letter = `Amanda:\n\nNo sé si existen las palabras perfectas, pero sí sé que contigo quiero seguir creando momentos, risas, recuerdos y sueños.\n\nMe haces feliz de una manera muy especial. Me gusta la forma en que los días se sienten distintos cuando estás presente, y me encantaría descubrir todo lo bonito que podríamos construir juntos.\n\nPor eso quería preguntártelo de una forma especial.`;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (selector) => document.querySelector(selector);

// Aparición suave de los elementos al desplazarse.
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Carta con efecto de escritura.
const typedLetter = $("#typedLetter");
let typingStarted = false;
function typeLetter() {
  if (typingStarted) return;
  typingStarted = true;
  if (reducedMotion) { typedLetter.textContent = letter; return; }
  let index = 0;
  const timer = setInterval(() => {
    typedLetter.textContent += letter[index] || "";
    index += 1;
    if (index >= letter.length) clearInterval(timer);
  }, 18);
}
new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) typeLetter();
}, { threshold: 0.38 }).observe($("#carta"));

// Mensajes de las razones.
document.querySelectorAll(".reason").forEach((button) => {
  button.addEventListener("click", () => {
    $("#reasonMessage").textContent = button.dataset.message;
    document.querySelectorAll(".reason").forEach((item) => item.setAttribute("aria-pressed", "false"));
    button.setAttribute("aria-pressed", "true");
  });
});

// Tono ambiental discreto (sin archivos externos).
let audioContext;
let ambientTimer;
$("#soundToggle").addEventListener("click", async (event) => {
  const button = event.currentTarget;
  const isPlaying = button.getAttribute("aria-pressed") === "true";
  if (isPlaying) {
    clearInterval(ambientTimer);
    button.setAttribute("aria-pressed", "false");
    button.querySelector("span:last-child").textContent = "Sonido";
    return;
  }
  audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
  await audioContext.resume();
  const playNote = () => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = [261.63, 329.63, 392][Math.floor(Math.random() * 3)];
    gain.gain.setValueAtTime(.0001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(.025, audioContext.currentTime + .06);
    gain.gain.exponentialRampToValueAtTime(.0001, audioContext.currentTime + 1.6);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start(); oscillator.stop(audioContext.currentTime + 1.7);
  };
  playNote(); ambientTimer = setInterval(playNote, 2200);
  button.setAttribute("aria-pressed", "true");
  button.querySelector("span:last-child").textContent = "Pausar";
});

// Envía una notificación por EmailJS si la configuración fue completada.
async function sendResponse(answer) {
  const cfg = siteConfig.emailConfig;
  if (!cfg.enabled || [cfg.publicKey, cfg.serviceId, cfg.templateId].some((item) => item.startsWith("PEGA_"))) {
    return { sent: false, message: "La respuesta quedó confirmada aquí. El aviso por correo se activa al configurar EmailJS." };
  }
  try {
    if (!window.emailjs) {
      await new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
        script.onload = resolve; script.onerror = reject; document.head.appendChild(script);
      });
      window.emailjs.init({ publicKey: cfg.publicKey });
    }
    await window.emailjs.send(cfg.serviceId, cfg.templateId, {
      answer,
      responded_at: new Intl.DateTimeFormat("es-EC", { dateStyle: "full", timeStyle: "short" }).format(new Date()),
      from_name: siteConfig.herName,
      to_name: siteConfig.yourName
    });
    return { sent: true, message: "La respuesta fue enviada a Maximiliano." };
  } catch (error) {
    console.error("No se pudo enviar el correo:", error);
    return { sent: false, message: "La respuesta se registró aquí, pero no se pudo enviar el correo. Revisa la configuración de EmailJS." };
  }
}

// Celebración y pantalla final, con ambas respuestas tratadas respetuosamente.
function celebrate() {
  if (reducedMotion) return;
  const canvas = $("#confetti"), ctx = canvas.getContext("2d");
  canvas.width = innerWidth; canvas.height = innerHeight;
  const pieces = Array.from({ length: 150 }, () => ({ x: Math.random() * canvas.width, y: -20 - Math.random() * canvas.height, size: 5 + Math.random() * 7, speed: 2 + Math.random() * 4, sway: Math.random() * .07, color: ["#d96e89", "#be9453", "#e9e2f5", "#ffffff"][Math.floor(Math.random() * 4)] }));
  let frame = 0;
  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((piece) => { piece.y += piece.speed; piece.x += Math.sin(frame * piece.sway) * 1.5; ctx.fillStyle = piece.color; ctx.fillRect(piece.x, piece.y, piece.size, piece.size * .65); });
    frame++;
    if (frame < 250) requestAnimationFrame(draw); else ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
  draw();
}

document.querySelectorAll("[data-answer]").forEach((button) => {
  button.addEventListener("click", async () => {
    const answer = button.dataset.answer;
    const isYes = answer === "Sí, quiero";
    $("#answerIcon").textContent = isYes ? "♥" : "✦";
    $("#answerEyebrow").textContent = isYes ? "Un momento para recordar" : "Gracias por tu sinceridad";
    $("#answerTitle").innerHTML = isYes ? "Hiciste muy feliz a <em>Maximiliano.</em>" : "Tómate el tiempo que <em>necesites.</em>";
    $("#answerText").textContent = isYes ? "Gracias por decir que sí. Ojalá esto sea el comienzo de algo precioso para los dos. 💖" : "No hay prisa ni presión. Gracias por llegar hasta aquí y responder con honestidad.";
    $("#sendStatus").textContent = "Guardando tu respuesta…";
    $("#answerScreen").hidden = false;
    document.body.style.overflow = "hidden";
    if (isYes) celebrate();
    const result = await sendResponse(answer);
    $("#sendStatus").textContent = result.message;
  });
});

$("#restartButton").addEventListener("click", () => {
  $("#answerScreen").hidden = true;
  document.body.style.overflow = "";
  $("#pregunta").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
});

window.addEventListener("resize", () => { const canvas = $("#confetti"); canvas.width = innerWidth; canvas.height = innerHeight; });
