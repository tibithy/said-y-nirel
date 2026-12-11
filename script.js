
// CONTADOR DESDE EL 22 DE DICIEMBRE DE 2025
const startDate = new Date(2025, 11, 22, 0, 0, 0);

function updateCounter() {
  const now = new Date();
  const difference = now - startDate;

  if (difference < 0) return;

  const days = Math.floor(difference / 86400000);
  const hours = Math.floor((difference / 3600000) % 24);
  const minutes = Math.floor((difference / 60000) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCounter();
setInterval(updateCounter, 1000);


// MENSAJES DE LOS SEIS SOBRES
const messages = [
  {
    title: "Para los días difíciles",
    text: "Gracias por seguir eligiéndonos incluso en los días difíciles. Quiero que nunca olvides que valoro cada esfuerzo que hacemos por nuestra historia."
  },
  {
    title: "Lo importante que eres",
    text: "Nunca dudes de lo importante que eres para mí. Tu presencia en mi vida significa muchísimo y agradezco poder compartir tantos momentos contigo."
  },
  {
    title: "Lo que me haces sentir",
    text: "Me encanta saber que puedo compartir mi vida contigo. Hay momentos sencillos que se vuelven inolvidables simplemente porque estás tú."
  },
  {
    title: "Tus sueños",
    text: "Quiero verte cumplir tus sueños y estar ahí para apoyarte. Espero poder celebrar tus logros y acompañarte en cada etapa que venga."
  },
  {
    title: "Todos nuestros lugares",
    text: "No importa cuántos lugares conozcamos, mi lugar favorito será a tu lado. Quiero descubrir el mundo contigo, comenzando por aquella playa que tanto imagino."
  },
  {
    title: "Para ti, Nirel. Mi último sobre. ♡",
    text: `Hay algo que quiero que jamás olvides: no importa cuánto tiempo pase, cuántos días difíciles atravesemos ni cuántas veces podamos discutir, yo quiero una vida a tu lado.

No quiero que nuestra historia sea perfecta, quiero que sea nuestra. Que aprendamos de nuestros errores, que sepamos escucharnos, que sigamos creciendo y que, incluso cuando las cosas no sean fáciles, nunca olvidemos por qué comenzamos.

Quiero compartir contigo los días bonitos, pero también construir contigo la tranquilidad de saber que podemos superar los difíciles. Quiero conocer nuevos lugares, cumplir sueños, crear recuerdos y mirar atrás algún día para recordar todo lo que vivimos juntos.

No sé exactamente qué nos espera en el futuro, pero sí sé algo: me hace mucha ilusión imaginarlo contigo.

No quiero solamente más tiempo contigo. Quiero una vida contigo. ♡`
  }
];

const envelopes = document.querySelectorAll(".envelope");
const reveal = document.getElementById("letter-reveal");
const letterTitle = document.getElementById("letter-title");
const letterText = document.getElementById("letter-text");
const letterLabel = document.getElementById("letter-label");
const progress = document.getElementById("letters-progress");
const closeLetter = document.getElementById("close-letter");

const opened = new Set();

function updateEnvelopeProgress() {
  progress.textContent = `Has descubierto ${opened.size} de 5 mensajes.`;

  if (opened.size === 5) {
    envelopes[5].disabled = false;
    envelopes[5].querySelector("small").textContent = "ABRIR MI ÚLTIMO REGALO";
    progress.textContent = "Has descubierto todos los mensajes. ¡Tu último sobre te espera! ♡";
  }
}

envelopes.forEach((envelope) => {
  envelope.addEventListener("click", () => {
    const index = Number(envelope.dataset.letter);

    if (index === 5 && opened.size < 5) return;

    if (index < 5) {
      opened.add(index);
      envelope.classList.add("opened");
      envelope.querySelector("small").textContent = "MENSAJE DESCUBIERTO";
      updateEnvelopeProgress();
    }

    const message = messages[index];

    letterTitle.textContent = message.title;
    letterText.textContent = message.text;
    letterLabel.textContent = index === 5
      ? "UN MENSAJE QUE QUIERO QUE GUARDES SIEMPRE"
      : "UN MENSAJE PARA TI";

    reveal.hidden = false;
    reveal.scrollIntoView({ behavior: "smooth", block: "center" });
  });
});

closeLetter.addEventListener("click", () => {
  reveal.hidden = true;
});


// ÚLTIMO REGALO
const finalButton = document.getElementById("final-gift-button");
const finalGift = document.getElementById("final-gift");

finalButton.addEventListener("click", () => {
  finalGift.hidden = false;
  finalButton.textContent = "Mi último regalo, para siempre ♡";
  finalButton.disabled = true;
  finalGift.scrollIntoView({ behavior: "smooth", block: "center" });
});
