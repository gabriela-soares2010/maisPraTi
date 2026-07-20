// let livro = {
//     titulo: "Harry Potter e a Pedra Filosofal",
//     autor: "J.K. Rowling",
//     tema: "Fantasia"
// };

// for (const chave in livro) {
//     console.log(chave + ": " + livro[chave]);
// }

// let frutas = ["maçã", "uva", "pêssego"];

// for (const [indice, valor] of frutas.entries()) {
//     console.log(indice, valor);
// } 

// let filmes=[
//     {titulo: "10 coisas que odeio em você", gênero: "romance "},
//     {titulo: "Nárnia", gênero: "fantasia"},
//     {titulo: "It: A coisa", gênero: "terror"},
//     {titulo: "Gente grande", gênero: "comédia"}  
// ]
// console.table(filmes)

// for(const {titulo, gênero} of filmes){
//     console.log(titulo, gênero)
// } 
let carro = {
    Cor: "Preto",
    Marca: "Volkswagen",
    Modelo: "Virtus",
    Ano: "2020"
};

for (let chave in carro) {
    console.log(`${chave}: ${carro[chave]}`);
}


let cidades=["Sapucaia do Sul", "Caxias do Sul", "Canoas", "Cachoeirinha"]

for(const cidade of cidades){
    if(cidade.startsWith('S')){
console.log(cidade)
    }
}
let array = [1, 30, 80, 45];
let soma = 0;

array.forEach((n) => {
    soma += n;
});

console.log(soma);


const turma=[
    {nome:"Julia", nota:"7"},
    {nome:"Giulia", nota:"2"},
    {nome:"Vitor", nota:"9"},
    {nome:"Nathan", nota:"5"},
    {nome:"Guilherme", nota:"6"},
]
let aprovados=[]
let reprovados=[]
let soma=0

turma.forEach(({nome, nota}) => {
    soma+=nota
    if(nota>=6){
        aprovados.push(nome)
    }else{
        reprovados.push(nome)
    }
})
let media=soma/turma.length

console.log("Aprovados: "+aprovados)
console.log("Reprovados: ",reprovados)
console.log("Média: ", media)