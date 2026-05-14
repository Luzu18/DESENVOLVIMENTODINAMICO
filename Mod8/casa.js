class casa {
    constructor (cor, numQuarto, temGaragem) {
        this.cor = cor;
        this.numQuarto = numQuarto;
        this.temGaragem = temGaragem;
    }
    
    descrever() {
        let descricao = `Esta casa é de cor ${this.cor}, tem ${this.numQuarto} quartos(s)...`;
        if (this.temGaragem) {
            descricao += ` e tem uma garagem.`;
        } else {
            descricao += ` e não tem garagem.`;
        }
        return descricao;
    }
}

const minhaCasa = new casa("verde", 3, true);
const suaCasa = new casa("roxa", 2, false);

console.log(minhaCasa.descrever());
console.log(suaCasa.descrever());