class Esporte{
    nome;

    constructor(nome){
        this.nome = nome;
    }
}

class Basquete extends Esporte{
    constructor(nome, conferencia, vitorias, classificacao){
        super(nome);
        this.conferencia = conferencia;
        this.vitorias = vitorias;
        this.classificacao = classificacao;
    }

    torcer(){
        console.log("Vamos ganhar " + this.nome);
    }
}

class Futebol extends Esporte{
    constructor(nome, estado, divisao, classificacao){
        super(nome);
        this.estado = estado;
        this.divisao = divisao;
        this.classificacao = classificacao;
    }

    torcer(){
        console.log("Vamos fazer gol " + this.nome);
    }
}

const timeDeBasquete = new Basquete('Lakers', 'Oeste', 53, 4);
const timeDeFutebol1 = new Futebol('Vasco', 'Rio de Janeiro', 1, 16);
const timeDeFutebol2 = new Futebol('Real Madrid', 'Madrid', 1, 2);


console.log(timeDeBasquete);
console.log(timeDeFutebol1);
console.log(timeDeFutebol2);
timeDeBasquete.torcer();
timeDeFutebol1.torcer();