// Scroll suave
function scrollToSection() {
document.getElementById("inscricao").scrollIntoView({
behavior: "smooth"
});
}

// Entrar grupo
function entrarGrupo() {
alert("Peça o link do grupo aos ADMs no WhatsApp!");
}

// Contador regressivo
const contador = document.getElementById("contador");
const dataEvento = new Date("May 1, 2026 00:00:00").getTime();

setInterval(() => {
let agora = new Date().getTime();
let distancia = dataEvento - agora;

let dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
let horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
let minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
let segundos = Math.floor((distancia % (1000 * 60)) / 1000);

contador.innerHTML = `Faltam ${dias}d ${horas}h ${minutos}m ${segundos}s`;
}, 1000);