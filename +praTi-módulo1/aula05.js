const prompt= require('prompt-sync')()
//let valor=Number(prompt('Digite um número: '))
//let cont=1

// while(cont<=10){
//     console.log(`${cont} X ${valor} = ${cont*valor}`)
//     cont++
// }

let valor=0
let soma=0
let cont=0

do{
   valor=Number(prompt('Digite um valor: '))
   soma+=valor
}while(valor!==0)
    
   console.log(soma)
