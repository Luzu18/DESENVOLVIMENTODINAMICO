function saudacao(){
    console.log("Olá, mundo!")
};
saudacao();


let novaSaudacao = (nome) => {
    let mensagem = `Olá meu nome é ${nome}.`
    return mensagem
};
console.log(novaSaudacao("Allisson"));


let soma = (a,b) => {
    return a+b
}
console.log(soma(20,6));