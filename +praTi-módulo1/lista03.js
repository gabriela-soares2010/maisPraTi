const PROMPT= require('prompt-sync')()

//1. Crie um objeto representando um produto com as propriedades: nome, preço,
// categoria e quantidade em estoque. Use for...in para percorrer e exibir todas as
// propriedades e seus valores. Em seguida, adicione uma nova propriedade
// desconto ao objeto e exiba o preço final calculado.

let produto={
    nome:"Box Harry Potter",
    preco:300,
    categoria:"Livros",
    quantEstoque:100

}
for(let chave in produto){
    console.log(chave+ ":"+ produto[chave])
}

produto.desconto=10
let precoFinal = produto.preco - (produto.preco * produto.desconto / 100)
console.log("Preço final: R$ " + precoFinal)

console.log("-------------------------------------------------------------------------------------")

//2. Crie dois objetos representando personagens de um jogo, cada um com as
// propriedades: nome, vida, ataque e defesa. Use for...in para exibir os atributos de
// cada personagem lado a lado e determine qual deles tem maior poder total
// (soma de vida + ataque + defesa).

let player1 = {
    nome: "Mago",
    vida: 90,
    ataque: 40,
    defesa: 20
}

let player2 = {
    nome: "Bruxa",
    vida: 100,
    ataque: 30,
    defesa: 40
}

let poderPlayer1 = 0
let poderPlayer2 = 0

for (let atributo in player1) {

    console.log(
        atributo + ": " +
        player1[atributo] + " | " +
        player2[atributo]
    );

    if (atributo !== "nome") {
        poderPlayer1 += player1[atributo]
        poderPlayer2 += player2[atributo]
    }
}

console.log("Poder do Mago:", poderPlayer1)
console.log("Poder da Bruxa:", poderPlayer2)

if (poderPlayer1 > poderPlayer2) {
    console.log(player1.nome + " é o vencedor.")
} else if (poderPlayer1 < poderPlayer2) {
    console.log(player2.nome + " é o vencedor.")
} else {
    console.log("Empate.")
}

console.log("-------------------------------------------------------------------------------------")


//3. Crie um objeto representando um funcionário com nome, cargo, salário e anos de
// experiência. Use for...in para listar todos os dados. Com base nos anos de
// experiência, calcule e exiba o bônus anual: até 2 anos = 5% do salário, de 3 a 5
// anos = 10%, acima de 5 anos = 15%.

let funcionario={
    nome:"Nicolas",
    cargo:"Gerente",
    salario:20000,
    anosExperiencia:10
}
for(let dados in funcionario){
    console.log(dados+ ":"+ funcionario[dados])
}

let bonus

if(funcionario.anosExperiencia<=2){
    bonus=(funcionario.salario*5)/100
}else if(funcionario.anosExperiencia<=5 ){
     bonus=(funcionario.salario*10)/100
}else{
     bonus=(funcionario.salario*15)/100
}

console.log("O bônus anual é ", bonus)


console.log("-------------------------------------------------------------------------------------")

// 4. Crie um objeto onde cada chave é o nome de um item e o valor é a quantidade
// no inventário do jogador (ex: { espada: 1, poção: 5, escudo: 2 }). Use for...in para
// listar o inventário completo. Permita que o usuário informe um item para usar:
// reduza a quantidade em 1 ou exiba "item esgotado" se for zero.

let inventario={
    espada: 1,
    poção: 5,
    escudo: 2 
}
for(let item in inventario){
    console.log(item + ": " + inventario[item])
}

let itemEscolhido = PROMPT("Qual item deseja usar?")

if (inventario[itemEscolhido] === undefined) {
    console.log("Item não existe.")
}else if (inventario[itemEscolhido] > 0) {
    inventario[itemEscolhido]--;
    console.log(`Você usou 1 ${itemEscolhido}.`)
}else {
    console.log("Item esgotado.")
}

console.log("Inventário atualizado:")
for (let item in inventario) {
    console.log(item + ": " + inventario[item])
}

console.log("-------------------------------------------------------------------------------------")
// 5. Crie um objeto representando o orçamento mensal de uma pessoa, com
// categorias como alimentação, transporte, lazer e saúde, cada uma com valor
// planejado e valor gasto. Use for...in para percorrer as categorias e exibir se cada
// uma ficou dentro ou acima do orçamento, e calcule o saldo geral do mês.

let orcamentoMensal={
    alimentacao: {planejado: 1000, gasto: 900 },
    transporte:{planejado:300, gasto:300},
    lazer:{planejado:500, gasto:650}
}

let saldo=0

for (let categoria in orcamentoMensal) {
    let dado = orcamentoMensal[categoria]

    if (dado.gasto <= dado.planejado) {
        console.log(categoria + ": Dentro do orçamento")
    } else {
        console.log(categoria + ": Acima do orçamento")
    } 
    saldo += dado.planejado - dado.gasto
}

console.log("Saldo geral: R$ " + saldo)

console.log("-------------------------------------------------------------------------------------")

// 6. Crie um array de objetos representando músicas, cada uma com título, artista e
// duração em segundos. Use for...of para exibir cada música no formato "Artista —
// Título (mm:ss)". Ao final, use forEach para somar a duração total e exiba-a no
// mesmo formato.

let musicas = [
    { titulo: "Blinding Lights", artista: "The Weeknd", duracao: 200 },
    { titulo: "Construção", artista: "Chico Buarque", duracao: 390 },
    { titulo: "Billie Jean", artista: "Michael Jackson", duracao: 294 }
]

for (let musica of musicas) {
    let min = Math.floor(musica.duracao / 60)
    let seg = musica.duracao % 60

    console.log( `${musica.artista} — ${musica.titulo} (${min}:${seg})`)
}

let total = 0;

musicas.forEach(musica => {total += musica.duracao;})

let minTotal = Math.floor(total / 60)
let segTotal = total % 60

console.log(`Duração total: ${minTotal}:${segTotal}`)
console.log("-------------------------------------------------------------------------------------")

// 7. Crie um array de objetos com nome e nota de 6 alunos. Use for...of para classificar
// cada aluno (Aprovado, Recuperação ou Reprovado) e exibir o resultado. Use
// forEach para calcular e exibir separadamente a média dos aprovados e a média
// dos reprovados.

let alunos=[
    {nome:"Joana", nota: 6},
    {nome:"Vinicius", nota: 2},
    {nome:"Caio", nota: 8},
    {nome:"Viviane", nota: 6},
    {nome:"Jaques", nota: 10},
    {nome:"Olivia", nota: 5},
]
let somaAprovados = 0
let qtdAprovados = 0
let somaReprovados = 0 
let qtdReprovados = 0

for(let aluno of alunos){
    let status

    if(aluno.nota>=6){
        status = "Aprovado"
        somaAprovados += aluno.nota
        qtdAprovados++
    }else if (aluno.nota >= 4) {
        status = "Recuperação"
    }
    else {
        status = "Reprovado"
        somaReprovados += aluno.nota
        qtdReprovados++
    }

    console.log(`${aluno.nome}: ${status}`)
}

let mediaAp=somaAprovados / qtdAprovados
console.log("Média aprovados:", mediaAp)

let mediaRep=somaReprovados / qtdReprovados
console.log( "Média reprovados:", mediaRep)

console.log("-------------------------------------------------------------------------------------")

// 8. Crie um array de objetos representando produtos com nome, preço e quantidade.
// Use forEach para calcular o valor total em estoque de cada produto (preço ×
// quantidade) e exibir um relatório. Ao final, exiba o valor total geral de todo o
// estoque.

let produtos=[
    {nome:"Refrigerante", valor:10, quantidadeE:100},
    {nome:"Café", valor:30, quantidadeE:50},
    {nome:"Detergente", valor:5, quantidadeE:30},
]
let totalGeral=0

produtos.forEach(produto => {
    let totalProduto=produto.valor * produto.quantidadeE

    console.log(`${produto.nome}: R$ ${totalProduto}`)
        totalGeral += totalProduto
})

console.log("Total geral: R$ " + totalGeral)
console.log("-------------------------------------------------------------------------------------")

// 9. Crie um array de objetos onde cada objeto representa um contato com nome,
// telefone e e-mail. Use forEach para listar todos os contatos formatados. Permita
// buscar um contato pelo nome usando for...of e exiba os dados encontrados ou
// uma mensagem de "não encontrado".
let contatos=[
    {nome:"Julia", telefone:99999, email:"juliasouza@gmail"},
    {nome:"Kaio", telefone:555555, email:"kaioluan@gmail"},
    {nome:"Vitor", telefone:888888, email:"vitorliell@gmail"}
]

contatos.forEach(contato => {console.log(`${contato.nome} - ${contato.telefone} - ${contato.email}`)})

let nomeBusca=PROMPT("Digite o nome: ")


for(let contato of contatos){
    if(contato.nome===nomeBusca){
        console.log("\nContato encontrado:")
        console.log("Nome:", contato.nome)
        console.log("Telefone:", contato.telefone)
        console.log("Email:", contato.email)

        break
    }

else{
    console.log("Contato não encontrado.")
    break
}
}  
console.log("-------------------------------------------------------------------------------------")

// 10. Implemente uma pilha usando um array para simular o histórico de um
// navegador. Crie as funções visitar(pagina) (push), voltar() (pop) e paginaAtual()
// (peek). Simule uma sessão: visite 4 páginas, volte 2 vezes e exiba a página atual a
// cada operação.

let historico = []
function visitar (pagina){
    historico.push(pagina)

console.log("Visitou: ",pagina)
paginaAtual()
}

function voltar(){
    let removida=historico.pop()
    console.log("Voltou da página: ",removida)
    paginaAtual()
}

function paginaAtual(){
    if(historico.length===0){
        console.log("Nenhuma página")
    }else{
        console.log("Página atual: ", historico.length-1)
    }
    console.log("                                                                                ")
}
visitar("Youtbe")
visitar("Twitter")
visitar("Instagram")
visitar("Tiktok")

voltar()
voltar()
console.log("-------------------------------------------------------------------------------------")

// 11. Implemente uma fila usando um array para simular o atendimento de uma
// clínica. Crie as funções chegarPaciente(nome) (enqueue), chamarProximo()
// (dequeue) e exibirFila(). Simule a chegada de 5 pacientes e o atendimento de 3,
// exibindo o estado da fila a cada operação.

let fila=[]

function chegarPaciente(nome){
    fila.push(nome)
    console.log("Chegou: ",nome)
    exibirFila()
}
function chamarProximo(){
    let paciente= fila.shift()
    console.log("Atendido: ",paciente)
    exibirFila()
}
function exibirFila(){
    console.log("Fila: ",fila)
}
chegarPaciente("Jaques")
chegarPaciente("Hyago")
chegarPaciente("Eduardo")
chegarPaciente("Paula")
chegarPaciente("Maria")

chamarProximo()
chamarProximo()
chamarProximo()
console.log("-------------------------------------------------------------------------------------")


// 12. Implemente uma lista ligada simples usando nós ({ valor, proximo }). Crie as
// funções adicionar(tarefa), remover(tarefa) e exibir() que percorre todos os nós.
// Simule um gerenciador de tarefas: adicione 4 tarefas, remova uma pelo nome e
// exiba a lista antes e depois.

class ListaLigada {

    constructor() {
        this.inicio = null
    }

    adicionar(valor) {

        let novoNo = {valor: valor, proximo: null}

        if (this.inicio === null) {
            this.inicio = novoNo
            return
        }

        let atual = this.inicio

        while (atual.proximo !== null) {
            atual = atual.proximo
        }
        atual.proximo = novoNo
    }

    remover(valor) {

        if (!this.inicio) return

        if (this.inicio.valor === valor) {
            this.inicio = this.inicio.proximo
            return
        }

        let atual = this.inicio

        while (atual.proximo && atual.proximo.valor !== valor) {
            atual = atual.proximo
        }

        if (atual.proximo) {
            atual.proximo =atual.proximo.proximo
        }
    }

    exibir() {

        let atual = this.inicio

        while (atual) {
            console.log(atual.valor)
            atual = atual.proximo
        }
    }
}

let tarefas = new ListaLigada()

tarefas.adicionar("Ir pra escola")
tarefas.adicionar("Trabalhar")
tarefas.adicionar("Fazer curso")
tarefas.adicionar("Dormir")

console.log("Antes:")
tarefas.exibir()

tarefas.remover("Trabalhar")

console.log("                                          ")
console.log("Depois:")
tarefas.exibir()