let somar = (a,b) => {
    return a+b;
};
console.log(somar(5, 3));


let dobrar = n => n*2;
console.log(dobrar(5));


let numeros = [1, 2, 3, 4, 5];
let numerosDobrados = numeros.map( n => n*2 );
console.log(numerosDobrados);


let saudacao = (nome, idade) => {
    let mensagem = `Olá, meu nome é ${nome} e eu tenho ${idade} anos.`;
    return mensagem;
};
console.log(saudacao("Allisson", 23))