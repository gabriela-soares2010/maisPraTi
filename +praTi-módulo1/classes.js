class Carro {
    constructor(marca, modelo, ano) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
    }

    mostrarCaracteristicas() {
        console.log(`O carro é um ${this.marca}, modelo ${this.modelo} e do ano ${this.ano}`);
    }
}

let FiatUno = new Carro('Fiat', 'Uno', 1992);

FiatUno.mostrarCaracteristicas();