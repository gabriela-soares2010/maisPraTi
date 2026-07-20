let valor1 = Number(PROMPT("Digite o primeiro valor: "));
let valor2 = Number(PROMPT("Digite o segundo valor: "));
let operacao = PROMPT("Digite uma das quatro operações (+, -, *, /): ");

switch (operacao) {

    case "+":
        console.log("Resultado:", valor1 + valor2);
        break;

    case "-":
        console.log("Resultado:", valor1 - valor2);
        break;

    case "*":
        console.log("Resultado:", valor1 * valor2);
        break;

    case "/":
        if (valor2 === 0) {
            console.log("Erro: divisão por zero");
        } else {
            console.log("Resultado:", valor1 / valor2);
        }
        break;

    default:
        console.log("Operação inválida");
}