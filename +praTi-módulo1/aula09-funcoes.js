let numeros=[10,5,8,20,3]

function soma(array){
    let totalSoma=0

    for(let i=0; i<array.length; i++){
        totalSoma+=array[i]
        
    }
    return totalSoma
}
console.log(soma(numeros))

function media(array){
let media=soma(array)/array.length
return media
}console.log(media(numeros))

function maior(array){
    let maior=array[0]
    for(let i=0; i<array.length; i++){

     if(maior<array[i]){
        maior=array[i]}
     }return maior
    }

function menor(array){
    let menor=array[0]
    for(let i=0;i<array.length;i++){
        if(menor>array[i])
            menor=array[i]
    }return menor
}    

console.log("Soma: ",soma(numeros))
console.log("Média: ",media(numeros))
console.log("Maior: ",maior(numeros))
console.log("Menor: ",menor(numeros))
