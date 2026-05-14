class casa {
    constructor(cor, numQuarto, temGaragem){
        this._cor = cor;
        this._numQuarto = numQuarto;
        this._temGaragem = temGaragem;
    }
    get cor() {
        return this._cor;
    }
    set cor(novaCor) {
        this._cor = novaCor;
    }
    get numQuarto() {
        return this._numQuarto;
    }
    set numQuarto(novoNumQuarto) {
        this._numQuarto = novoNumQuarto;
    }
    get temGaragem() {
        return this._temGaragem;
    }
    set temGaragem(novoTemGaragem) {
        this._temGaragem = novoTemGaragem;
    }
    descrever() {
        let descricao = `Esta casa é de cor ${this._cor}, tem ${this._numQuarto} quartos`;
        if (this._temGaragem) {
            descricao += "e tem uma garagem.";
        } else {
            descricao += "e não tem garagem.";
        }
        return descricao;
    }
}

class casaLuxuosa extends casa {
    constructor(cor, numeroDeQuartos, temGaragem, temPiscina) {
        super(cor, numeroDeQuartos, temGaragem);
        this._temPiscina = temPiscina;
    }
    get temPiscina() {
        return this._temPiscina;
    }
    set temPiscina(novoTemPiscina) {
        this._temPiscina = novoTemPiscina;
    }
    descrever() {
        let descricao = super.descrever();
        if (this._temPiscina) {
            descricao += " Também tem uma piscina.";
        } else {
            descricao += " Não tem piscina.";
        }
        return descricao;
    }
}

const minhaCasa = new casa("azul", 3, true);
const CasaLuxuosa = new casaLuxuosa("branca", 5,true, true);

console.log(minhaCasa.descrever());
console.log(CasaLuxuosa.descrever());