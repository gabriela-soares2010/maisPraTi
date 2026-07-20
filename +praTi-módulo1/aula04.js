//Faça um programa que solicite ao usuario a insercao de dois valores (um de cada vez).
//2  E mostre para ele duas opcoes 1-somar ou 2-subtrair
const prompt = require('prompt-sync')();
 let num1=Number(prompt('Digite o primeiro valor '))
 let num2=Number(prompt('Digite o segundo valor '))

 let opcao=Number(prompt(' 1-Somar\n 2-Subtrair\n 3-Multiplicar\n 4-Dividir '))

 switch(opcao){
     case 1:
         console.log(num1+num2)
         break

         case 2:
             console.log(num1-num2)
             break

             case 3:
                 console.log(num1*num2)
                 break

                 case 4:
                     console.log(num1/num2)

 default:
     console.log('Inválido')            
 }

/* if(opcao===1){
    resultado=num1+num2
}else if(opcao===2){
    resultado=num1-num2
}else{
    console.log('Inválido')
}
console.log(resultado) */



//const prompt = require('prompt-sync')();
let idade=Number(prompt('Qual a sua idade?'))
if(idade>=0 && idade<=18){
    console.log('Jovem')
}else if(idade>18 && idade<60){
    console.log('Adulto')
}else if(idade>60 && idade<120){
    console.log('Idoso')
}else{
    console.log('Inválido')
}