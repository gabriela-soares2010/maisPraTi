//Ler uma tempertaura em celsius e converter para fahreinheit

const prompt= require('prompt-sync')()
let tempC=Number(prompt('Digite a temperatura em Celsius: '))
let tempF= tempC*1.8+32

console.log('A temperatura convertida para Fahrenheit é: ', tempF)

//Ler numero total de habitantes, votos nulos, brancos e validos.
//  Calcular e mostrar a porcentagem de cada um

 let eleitores=Number(prompt('Digite o total de eleitores: '))
 let nulos=Number(prompt('Digite o total de votos nulos: '))
 let brancos=Number(prompt('Digite o total de votos brancos: '))
 let validos=Number(prompt('Digite o total votos válidos: '))

 let porcN= (nulos/eleitores)*100
 let porcB= (brancos/eleitores)*100
 let porcV= (validos/eleitores)*100

 console.log('A porcentagem total de votos nulos é: ',porcN,'%' )
  console.log('A porcentagem total de votos brancos é: ',porcB,'%')
   console.log('A porcentagem total de votos válidos é: ',porcV,'%')


   //Gere numeros de 1000 a 1999 e escreva aqueles que quando divididos por 11 dao resto 5

   for(i=1000; i<=1999; i++) {
    if(i%11===5)
    console.log(i)
   }

   //Calcular a redução de tempo de vida de um fumante, pergunte a quantidade de cigarros fumados por
   //  dia e os anos que ele ja fumou. Considere que cada fumante perde 10 minutos de vida a cada cigarro
   //  fumado, calcule quantos dias de vida um fumante perdera e exiba o total em dias

   let QporDia=Number(prompt('Qual a quantidade de cigarros fumados por dia?'))
   let QdeAnos=Number(prompt('A quantos anos fuma?'))
   let QdeDias=QdeAnos*365
   let QtotalC=QdeDias*QporDia
   let MinPerdidos=QtotalC*10
   let DiasPerdidos= MinPerdidos/1440

   console.log('A quantidade de dias de vida perdidos é de: ',DiasPerdidos.toFixed(2))

   // As maças custam 0,30 reais se comparem menos de uma duzia, e 0.25 se mais
   // . Leia a quantidade comprada e calcule o valor da compra

   let quantComprada=Number(prompt('Qual a quantidade de maças compradas?'))
   let valorTotal=0
   if(quantComprada<12 && quantComprada>0){
     valorTotal=(quantComprada*0.30)
    console.log('O total da compra é de: ',valorTotal,'reais.')
   }else if(quantComprada>=12){
    valorTotal=quantComprada*0.25
    console.log('O total da compra é de: ',valorTotal,'reais.')
   }else{
    console.log('Inválido')
   }


   // Ler 2 valores e mostrar eles em forma crescente
   let num1=Number(prompt('Digite o primeiro valor: '))
   let num2=Number(prompt('Digite o segundo valor: '))

   if(num1>num2){
    console.log(num1, num2)
   }else{
    console.log(num2, num1)
   }


   // Escreva um algoritmo que percorre um array e calcule:
   //A soma de todos os elementos, a média dos elementos, o maior valor e o menor valor

   let array=[10,20,30,40,50]
   let soma=0
   let maior=array[0]
   let menor=array[0]

   for(let i=0; i<array.length; i++){
     soma+=array[i]

     if(maior<array[i]){
        maior=array[i]
     }else if(menor>array[i]){
        menor=array[i]
     }
        
   }
   let media=soma/array.length

   console.log('soma: ',soma)
   console.log('média: ',media)
   console.log('maior: ',maior)
   console.log('menor: ',menor)
   



   