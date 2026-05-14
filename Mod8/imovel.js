class Imovel {
    constructor(endereco, tamanho) {
        this.endereco = endereco;
        this.tamanho = tamanho;
    }
    descrever() {
        throw new Error("Este método deve ser implementado por subclasses");
    }
}

class Casa extends Imovel {
    constructor(endereco, tamanho, cor, numeroDeQuartos, temGaragem) {
        super(endereco, tamanho);
        this.cor = cor;
        this.numeroDeQuartos = numeroDeQuartos
        this.temGaragem = temGaragem
    }
    descrever() {
        let descricao = `Casa localizada em ${this.endereco}, de cor ${this.cor}, com ${this.numeroDeQuartos} quartos, de tamanho ${this.tamanho}m²`;
        descricao += this.temGaragem ? " e possui garagem." : " e não possui garagem.";
        return descricao;
    }
}

class Apartamento extends Imovel {
    constructor(endereco, tamanho, numeroDoAndar, possuiElevador) {
        super(endereco, tamanho);
        this.numeroDoAndar = numeroDoAndar;
        this.possuiElevador = possuiElevador;
    }
    descrever() {
        let descricao = `Apartamento localizado em ${this.endereco}, no ${this.numeroDoAndar}º andar, de tamanho ${this.tamanho}m²`;
        descricao += this.possuiElevador ? " e possui elevador." : " e não possui elevador.";
        return descricao;
    }
}

function descreverImovel(imovel) {
    console.log(imovel.descrever());
}

const minhaCasa = new Casa("Rua A, 123", 120, "azul", 3, true);
const meuApartamento = new Apartamento("Avenida B, 456", 85, 7, true);

descreverImovel(minhaCasa);
descreverImovel(meuApartamento);