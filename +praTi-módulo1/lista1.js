const PROMPT= require('prompt-sync')()
// 1. Escreva um programa que pergunte a nota de um aluno (de 0 a 10). Exiba se o
// aluno foi Aprovado (nota maior ou igual a 7), em Recuperação (nota entre 5 e 6.9)
// ou Reprovado (nota menor que 5).

let nota=Number(PROMPT("Qual a sua nota (de 0 a 10)?"))
if(nota>=7 && nota<=10){
    console.log("Aprovado")
}else if(nota>=5 && nota<=6.9){
    console.log("Em recupercação")
}else if(nota<5 && nota>=0){
    console.log("Reprovado")
}else{
    console.log("Nota inválida ")
}

//Crie um programa que pergunte o ano de nascimento de uma pessoa e calcule
//sua idade. Com base na idade, exiba se ela é criança (até 12 anos), adolescente
//(de 13 a 17 anos), adulta (de 18 a 59 anos) ou idosa (60 anos ou mais).

let anoN=Number(PROMPT("Qual seu ano de nascimento?"))
let anoA=2026
let idade=anoA-anoN

if(idade<=12 && idade>=0){
    console.log("Criança")
}else if(idade>12 && idade<=17){
    console.log("Adolescente")
}else if(idade>=18 && idade<=59){
    console.log("Adulto")
}else if(idade>=60 && idade<=120){
    console.log("Idoso")
}else{
    ("Inválido")
}

//3. Escreva um programa que pergunte o salário mensal de um funcionário e o
//percentual de aumento concedido pela empresa. Caso o salário seja menor que
//R$ 1.500,00, o percentual de aumento deve ser dobrado automaticamente. Exiba o
//novo salário do funcionário.

let salario=Number(PROMPT("Qual seu salário mensal?"))
let percentual=Number(PROMPT("Qual o percentual de aumento concedido pela empresa?"))
let salarioCP=0

if(salario>1500){
    salarioCP=salario+((salario*percentual)/100)
}else if (salario<=1500){
    salarioCP=salario+(salario*(percentual*2)/100)
}
console.log("Novo sálario: ",salarioCP)

//4. Crie um programa que leia três números inteiros e exiba o maior deles, sem utilizar
//funções prontas como Math.max().


let n1= Number(PROMPT("Digite o primeiro número:"))
let n2= Number(PROMPT("Digite o segundo número:"))
let n3= Number(PROMPT("Digite o terceiro número:"))
let maior= n1

if (n2>maior) {
    maior= n2
} else if (n3> maior) {
    maior= n3
}
console.log("Maior número: ",maior)

// 5. Uma loja oferece desconto progressivo conforme o valor da compra. Faça um
// programa que leia o valor total de uma compra e aplique as seguintes regras:
// compras abaixo de R$ 100,00 não têm desconto; compras entre R$ 100,00 e R$
// 299,99 recebem 10% de desconto; compras entre R$ 300,00 e R$ 499,99 recebem
// 15% de desconto; compras acima de R$ 500,00 recebem 20% de desconto. Exiba o
// valor original, o desconto aplicado e o valor final a pagar.

let valorCompra= Number(PROMPT("Digite o valor da compra:"))

let p10=valorCompra*10/100
let p15=valorCompra*15/100
let p20=valorCompra*20/100

let d10=valorCompra-p10
let d15=valorCompra-p15
let d20=valorCompra-p20

if(valorCompra<100){
    console.log("O valor final da compra é: ",valorCompra)
}else if(valorCompra>=100 && valorCompra<=299.99){
    console.log("O valor final da compra é: ",d10)
}else if(valorCompra>=300 && valorCompra<=499.99){
    console.log("O valor final da compra é: ",d15)
}else if(valorCompra>=500){
    console.log("O valor final da compra é: ",d20)
}


// 6. Crie um programa de caixa eletrônico simplificado. O usuário informa o valor que
// deseja sacar (múltiplo de 10). O programa deve calcular e exibir a menor
// quantidade possível de cédulas de R$ 100, R$ 50, R$ 20 e R$ 10 necessárias para
// compor o saque.

let valor= Number(PROMPT("Digite o valor do saque: "))

if (valor % 10!== 0) {
    console.log("O valor deve ser múltiplo de 10")
} else {
    let notas100 = Math.floor(valor/100)
    valor = valor % 100

    let notas50 = Math.floor(valor/50)
    valor = valor % 50

    let notas20 = Math.floor(valor/20)
    valor = valor % 20

    let notas10 = Math.floor(valor/10)

    console.log("Notas de R$100:", notas100)
    console.log("Notas de R$50:", notas50)
    console.log("Notas de R$20:", notas20)
    console.log("Notas de R$10:", notas10)
}

// 7. Faça um programa que funcione como uma calculadora básica. Leia dois
// números e uma operação desejada (+, -, *, /). Usando switch case, realize a
// operação correspondente e exiba o resultado. Trate o caso de divisão por zero e
// de operação inválida.

let valor1 = Number(PROMPT("Digite o primeiro valor: "))
let valor2 = Number(PROMPT("Digite o segundo valor: "))
let operacao = PROMPT("Digite uma das quatro operações (+, -, *, /): ")

switch (operacao) {

    case "+":
        console.log("Resultado:", valor1 + valor2)
        break;

    case "-":
        console.log("Resultado:", valor1 - valor2)
        break;

    case "*":
        console.log("Resultado:", valor1 * valor2)
        break;

    case "/":
        if (valor2 === 0) {
            console.log("Erro: divisão por zero")
        } else {
            console.log("Resultado:", valor1 / valor2)
        }
        break;

    default:
        console.log("Operação inválida")
}

//8. Uma pizzaria cobra por tamanho e tipo de borda. Faça um programa que leia o
// tamanho da pizza (P, M ou G) e o tipo de borda (tradicional ou recheada) usando
// switch case. Os preços base são: P = R$ 25,00, M = R$ 35,00, G = R$ 45,00. A borda
// recheada acrescenta R$ 8,00 em qualquer tamanho. Exiba o valor total do pedido.

let tamanho = String(PROMPT("Qual o tamanho da pizza (P, M ou G)? ")).toUpperCase()
let borda = String(PROMPT("Qual o tipo de borda (tradicional ou recheada)? ")).toLowerCase()
let preco=0

switch (tamanho) {
    case "P":
        preco = 25
        break

    case "M":
        preco = 35
        break

    case "G":
        preco = 45
        break

    default:
        console.log("Tamanho inválido")
        preco = 0
}
if(borda==="recheada"){
    preco+=8
}
console.log("O preço final é: ",preco)

// 9. Crie um programa que leia o número do mês (1 a 12) e, usando switch case, exiba
// o nome do mês correspondente e quantos dias ele possui. Para fevereiro,
// pergunte ao usuário se o ano é bissexto e ajuste a quantidade de dias para 29
// caso seja.

let mes = Number(PROMPT("Digite o número do mês (1 a 12): "))

switch (mes) {
    case 1:
        console.log("Janeiro\n31 dias")

    case 2:
    let bissexto = PROMPT("É ano bissexto? (sim ou não): ").toLowerCase()
    
    if (bissexto==="sim") {
        console.log("Fevereiro\n29 dias")
    } else if(bisse644xto==="não"|| "nao") {
        console.log("Fevereiro \n28 dias")
    }else{
        console.log("Inválido")
    }
    break;

    case 3:
        console.log("Março\n31 dias")
        break;

    case 4:
        console.log("Abril\n30 dias")
        break;

    case 5:
        console.log("Maio\n31 dias")
        break;

    case 6:
        console.log("Junho\n30 dias")
        break;

    case 7:
        console.log("Julho\n31 dias")
        break;

    case 8:
        console.log("Agosto\n31 dias")
        break;

    case 9:
        console.log("Setembro\n30 dias")
        break;

    case 10:
        console.log("Outubro\n31 dias")
        break;

    case 11:
        console.log("Novembro\n30 dias")
        break;

    case 12:
        console.log("Dezembro\n31 dias")
        break;
}

// 10. Um estacionamento cobra por faixas de tempo. Faça um programa que leia
// quantas horas um veículo ficou estacionado e, usando switch case com
// intervalos, calcule o valor a pagar conforme a tabela: 1a hora = R$ 8,00; 2a hora =
// R$ 6,00; 3a hora = R$ 4,00; acima de 3 horas = R$ 4,00 pelas primeiras 3 horas mais
// R$ 2,00 por hora adicional. Exiba o tempo total e o valor cobrado.


let horas = Number(PROMPT("Quantas horas o veículo ficou estacionado? "))
let v = 0

switch (true) {

    case (horas === 1):
        v = 8
        break;

    case (horas === 2):
        v = 14
        break;

    case (horas === 3):
        v = 18
        break;

    case (horas > 3):
        v = 12 + ((horas - 3) * 2)
        break;

    default:
        console.log("Quantidade de horas inválida")
}

console.log("Horas:", horas)
console.log("Valor a pagar: R$", v)