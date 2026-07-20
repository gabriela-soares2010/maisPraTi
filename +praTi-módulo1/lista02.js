const PROMPT = require('prompt-sync')()

// 1. Peça ao usuário um número e exiba sua tabuada completa (de 1 a 10)
// usando um laço for. Em seguida, pergunte se ele deseja ver outra
// tabuada e repita enquanto a resposta for "sim".

let resposta = PROMPT("Quer ver a tabuada? (sim ou não): ")

while (resposta.toLowerCase() === "sim") {
    let numero = Number(PROMPT("Digite um número: "))

    console.log(`\nTabuada do ${numero}:`)

    for (let i = 1; i <= 10; i++) {
        console.log(`${numero} x ${i} = ${numero * i}`)
    }

    resposta = PROMPT("Deseja ver outra tabuada? (sim/não): ")
}

console.log("encerrado")


//2. Leia um número inteiro positivo e, usando um laço while, calcule e exiba quantos
//dígitos ele possui. Trate o caso do número zero (que possui 1 dígito).
let numero= Number(PROMPT("Digite um número inteiro positivo: "))
if(numero===0){
    console.log("Possui 1 dígito")
}else{
    let cont=0

    while(numero>0){
        numero=Math.floor(numero/10)
        cont++
    }
    console.log(`Possui ${cont} dígitos`)
}

//3. Peça ao usuário quantos termos da sequência de Fibonacci deseja ver e exiba-os
//usando um laço for. Exemplo: 1, 1, 2, 3, 5, 8, 13...

let termos = Number(PROMPT("Quantos termos?"))

let a = 1
let b = 1

for (let i = 1; i <= termos; i++) {
    console.log(a);

    let soma = a + b
    a = b
    b = soma
}

//4. Defina uma senha fixa no código. Peça ao usuário que a digite e, usando um laço
//do...while, permita no máximo 3 tentativas. Exiba se ele acertou ou se esgotou as
//tentativas.

let senha="12345"
let tentativa
let cont=0

do{
    tentativa=PROMPT("Digite a senha: ")
    cont++

    if(tentativa===senha){
        console.log('Senha correta ')
        break
    }
}while(cont<3)
    
    if(tentativa!==senha){
        console.log("O número de tentativas acabou")
    }



//5. Leia um número N e exiba todos os números primos entre 2 e N usando laços
//aninhados (for dentro de for). Exiba também a quantidade total de primos
//encontrados.


let numeroo = Number(PROMPT("Digite um número: "))
let contador=0

for(let i=2; i<=numeroo;i++){
    let primo=true

    for(let j=2; j<i;j++){
        if(i%j===0){
            primo=false
            break
        }
    }
    if (primo) {
        console.log(i);
        contador++;
    }
}
console.log(`Total de primos ${contador}`)

//6. Crie um array e leia via laço o nome e a nota de 5 alunos. Ao final, exiba: a média
//da turma, o nome do aluno com maior nota e o nome do aluno com menor nota.
//Não use funções prontas como Math.max().7

let nomes = []
let notas = []

let soma = 0

for (let i = 0; i < 5; i++) {
    nomes[i] = PROMPT(`Nome do aluno ${i + 1}:`)
    notas[i] = Number(PROMPT(`Nota de ${nomes[i]}:`))

    soma += notas[i]
}

let MaiorNota = notas[0]
let menorNota = notas[0]
let MaiorAluno = nomes[0]
let menorAluno = nomes[0]


for (let i = 1; i < 5; i++) {
    if (notas[i] > MaiorNota) {
        MaiorNota = notas[i]
        MaiorAluno = nomes[i]
    }

    if (notas[i] < menorNota) {
        menorNota = notas[i]
        menorAluno = nomes[i]
    }
}

let media = soma / 5

console.log(`Média da turma: ${media}`)
console.log(`Maior nota: ${MaiorAluno}`)
console.log(`Menor nota: ${menorAluno}`)


//7. Simule um carrinho de compras: leia nomes e preços
//  de produtos em um laço até
//o usuário digitar "sair". Armazene em arrays. 
// Ao final, liste todos os itens, exiba o
//subtotal, aplique 10% de desconto se houver mais 
// de 3 itens e mostre o total a
//pagar.

let produtos = []
let precos = []

while (true) {
    let nome = PROMPT("Digite o produto (ou 'sair'):")

    if (nome.toLowerCase() === "sair") {
        break
    }

    let preco = Number(PROMPT("Digite o preço:"))

    produtos.push(nome)
    precos.push(preco)
}

let subtotal = 0

console.log("Itens do carrinho:")

for (let i = 0; i < produtos.length; i++) {
    console.log(`${produtos[i]} - R$ ${precos[i].toFixed(2)}`)
    subtotal += precos[i]
}

let desconto = 0

if (produtos.length > 3) {
    desconto = subtotal * 0.10
}

let total = subtotal - desconto;

console.log(`Subtotal: R$ ${subtotal.toFixed(2)}`)
console.log(`Desconto: R$ ${desconto.toFixed(2)}`)
console.log(`Total: R$ ${total.toFixed(2)}`)


//8. Leia uma palavra, armazene seus caracteres em um array e, percorrendo-o de
//trás para frente com um laço for, monte a palavra invertida. Exiba a palavra
//original, a invertida e informe se ela é um palíndromo.

let palavra = PROMPT("Digite uma palavra:")

let invertida = ""


for (let i = palavra.length - 1; i >= 0; i--) {
    invertida += palavra[i]
}


console.log(`Palavra original: ${palavra}`)
console.log(`Palavra invertida: ${invertida}`)


if (palavra.toLowerCase() === invertida.toLowerCase()) {
    console.log("É palíndromo");
} else {
    console.log("Não é palíndromo ");
}

//9. Sorteie um número entre 1 e 100 com Math.random().
//  Usando um laço do...while,
//peça ao usuário para adivinhar; a cada tentativa, 
// diga se o número é maior ou
//menor. Registre as tentativas em um array e, ao 
// acertar, exiba o histórico e
//quantas tentativas foram necessárias.


let numeroSorteado = Math.floor(Math.random() * 100) + 1
let tent
let historico = []

do {
    tent= Number(PROMPT("Adivinhe o número (1 a 100):"))

    historico.push(tent)

    if (tent < numeroSorteado) {
        console.log("O número é maior.")
    } else if (tent > numeroSorteado) {
        console.log("O número é menor.")
    }

} while (tent !== numeroSorteado)

console.log("Parabéns! Você acertou.")
console.log(`Tentativas: ${historico.length}`)
console.log("Histórico:", historico)

//10. Crie uma matriz 3×4 (3 alunos, 4 notas cada). 
//  os valores via laços aninhados.
//Calcule e exiba a média de cada aluno,
//  a média geral da turma e qual aluno teve
//o melhor desempenho.

let notass = []
let mediaGeral = 0

let melhorMedia = 0
let melhorAluno = 0

for (let i = 0; i < 3; i++) {
    notass[i] = []
    let somaAluno = 0

    for (let j = 0; j < 4; j++) {
        notass[i][j] = Number( PROMPT(`Digite a nota ${j + 1} do aluno ${i + 1}:`));

        somaAluno += notass[i][j]
    }

    let mediaAluno = somaAluno / 4

    console.log(`Média do aluno ${i + 1}: ${mediaAluno.toFixed(2)}`)

    mediaGeral += somaAluno

    if (mediaAluno > melhorMedia) {
        melhorMedia = mediaAluno
        melhorAluno = i + 1
    }
}

mediaGeral /= 12

console.log(`Média geral da turma: ${mediaGeral.toFixed(2)}`)
console.log(`Melhor desempenho: Aluno ${melhorAluno}`)