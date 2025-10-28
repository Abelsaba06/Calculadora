function calcular(){
    while (operacion.includes("^")) {
        operacion = operacion.replace("^", "**");
    }
    while (operacion.includes("√")) {
        operacion = operacion.replace("√", "Math.sqrt");
    }
    let resultado = eval(operacion);
    input.value = resultado;
    operacion = resultado.toString();
}
let operacion=''
let resultado=0
let input=document.getElementById("numero_mostrado")
let buttons=document.body.getElementsByTagName("button")
function numero(num) {
    operacion+=num
    input.value=operacion
}

let numeros=["1","2","3","4","5","6","7","8","9","0"]
numeros.forEach(id => {
    document.getElementById(id).onclick = () => numero(id);
});
let operadores= ["suma", "resta", "multiplicacion", "division", "potencia", "raiz"]

function operador(op) {
    switch(op){
        case "suma": operacion += "+"; break;
        case "resta": operacion += "-"; break;
        case "multiplicacion": operacion += "*"; break;
        case "division": operacion += "/"; break;
        case "potencia": operacion += "^"; break;
        case "raiz": operacion += "√"; break; 
    }
    input.value = operacion;
}
let paréntesis = ["(", ")"];

paréntesis.forEach(id => {
    document.getElementById(id).onclick = () => {
        operacion += id; 
        input.value = operacion;
    };
});
operadores.forEach(id => {
    document.getElementById(id).onclick = () => operador(id);
});
function limpiar() {
    operacion = '';
    input.value = '';
}
function deshacer() {
    operacion = operacion.slice(0, -1);
    input.value = operacion;
}

document.getElementById("clear").onclick= ()=> limpiar()
document.getElementById("deshacer").onclick= ()=> deshacer()
document.getElementById("resultado").onclick= ()=> calcular()