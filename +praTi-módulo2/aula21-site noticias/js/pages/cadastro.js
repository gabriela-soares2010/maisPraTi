import { buscarCep } from "../services/viaCep";

let form = document.querySelector('#form-cadastro')
let campoCep= documento.querySelector('#cep')

campoCep.addEventListener('blur', async()=>{
    if(!campoCep.value)return

    try{
        let endereco=await buscarCep(campoCep.value)
        document.querySelector('#logradouro').value=endereco.logradouro
        document.querySelector('#bairro').value=endereco.bairro
        document.querySelector('#cidade').value=endereco.cidade
        document.querySelector('#uf').value=endereco.uf
    }catch(error){
        console.error(error.message)
    }
})