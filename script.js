// elementos del dom
const display = document.getElementById("display");
const listaHist = document.getElementById("lista-hist");
const btnBorrarHist = document.getElementById("btn-borrar-hist");
const btnTema = document.getElementById("btn-tema");

// cargar datos guardados
let histData = JSON.parse(localStorage.getItem("histCalc")) || [];
pintarHistorial();
aplicarTemaGuardado();

// agregar numero o signo al display
function appendToDisplay(input) {
if (display.value === "Error" || display.value === "Sin div entre 0") {
display.value = "";
}
display.value += input;
}

// limpiar pantalla
function clearDisplay() {
display.value = "";
}

// borrar ultimo caracter
function delLast() {
display.value = display.value.slice(0, -1);
}

// calcular con validacion de division por cero
function calculate() {
let expr = display.value.trim();
if (!expr) return;

try {
// evitar division por cero directa
if (/\/0(?![.0-9])/.test(expr)) {
display.value = "Sin div entre 0";
return;
}

let res = eval(expr);
if (!isFinite(res)) {
display.value = "Error";
return;
}

let resFinal = Number(res.toFixed(6)).toString();
guardarHistorial(expr + " = " + resFinal);
display.value = resFinal;
} catch (error) {
display.value = "Error"; 
}
}

// guardar en localstorage
function guardarHistorial(texto) {
histData.unshift(texto);
if (histData.length > 12) {
histData.pop();
}
localStorage.setItem("histCalc", JSON.stringify(histData));
pintarHistorial();
}

// mostrar lista en pantalla
function pintarHistorial() {
listaHist.innerHTML = "";
if (histData.length === 0) {
let li = document.createElement("li");
li.textContent = "Sin registros";
listaHist.appendChild(li);
return;
}

for (let i = 0; i < histData.length; i++) {
let li = document.createElement("li");
li.textContent = histData[i];
listaHist.appendChild(li);
}
}

// limpiar historial
btnBorrarHist.addEventListener("click", function () {
histData = [];
localStorage.removeItem("histCalc");
pintarHistorial();
});

// cambiar tema claro y oscuro
btnTema.addEventListener("click", function () {
document.body.classList.toggle("oscuro");
let esOscuro = document.body.classList.contains("oscuro");
btnTema.textContent = esOscuro ? "Modo Claro" : "Modo Oscuro";
localStorage.setItem("temaCalc", esOscuro ? "oscuro" : "claro");
});

// recuperar tema al abrir
function aplicarTemaGuardado() {
let guardado = localStorage.getItem("temaCalc");
if (guardado === "oscuro") {
document.body.classList.add("oscuro");
btnTema.textContent = "Modo Claro";
}
}