class Imovel {
    constructor(endereco, tamanho) {
        this.endereco = endereco;
        this.tamanho = tamanho;
    }
    descrever() {
        throw new Error("Este método deve ser implementado por subclasses");
    }
    validar() {
        if (!this.endereco || !this.tamanho) {
            throw new Error("Dados inválidos para o imóvel");
        }
    }
}

class Casa extends Imovel {
    constructor(endereco, tamanho, cor, numeroDeQuartos, temGaragem) {
        super(endereco, tamanho);
        this.cor =cor;
        this.numeroDeQuartos;
        this.temGaragem;
    }

    descrever() {
        try{
            this.validar();

            let descricao = `casa localizada em ${this.endereco},
            de cor ${this.cor}, com${this.numeroDeQuartos} quartos,
            de tamanho ${this.tamanho}m²`;

            descricao += this.temGaragem ? " e possui garagem." : " e não possui garagem.";
            return descricao;
        } catch (error) {
            throw new Error(`Erro ao descrever a casa: ${error.message}`);
        }
    }
}

class Apartamento extends Imovel {
    constructor(endereco, tamanho, numeroDoAndar, possuiElevador) {
        super(endereco, tamanho);
        this.numeroDoAndar = numeroDoAndar;
        this.possuiElevador = possuiElevador;
    }
    descrever() {
        try {
            this.validar();
            let descricao = `Apartamento localizado em ${this.endereco},
            no ${this.numeroDoAndar}º andar, de tamnho ${this.tamanho}m²`;
            descricao += this.possuiElevador ? " e possui elevador." : " e não possui elevador.";
            return descricao;
        } catch (error) {
            throw new Error(`Erro ao descrever o partamento: ${error.message}`);
        }
    }
}

function descreverImovel(imovel) {
    try {
        console.log(imovel.descrever());
    } catch (error) {
        console.error(error.message);
    }
}

const minhaCasa = new Casa("Rua A, 123", 120, "azul", 3, true);
const meuApartamento = new Apartamento ("Avenida B, 456", 85, 7, true);

descreverImovel(minhaCasa);
descreverImovel(meuApartamento);

const casaInvalida = new Casa("", 0, "verde", 2, false);
descreverImovel(casaInvalida);