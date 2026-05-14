let somarParametros = function(parametro1, parametro2) {
    console.log("Parâmetro 1: " + parametro1);
    console.log("Parâmetro 2: " + parametro2);

    let resultado = parametro1 + parametro2;

    console.log("Resultado: " + resultado);

    return resultado;
}

let resultado = somarParametros(5, 10);
console.log("Resultado da chamada da função somarParametro: " + resultado);



function executarFuncao(funcao, valor1, valor2) {
    console.log("\nExecutando a função passada como argumento ou parâmetro: ");
    return funcao(valor1, valor2);
}

let resultadoExecucao = executarFuncao(somarParametros, 7, 3);
console.log("Resultado da execução da função passada como argumento: " + resultadoExecucao);



let resultadoImediato = (function(a,b){
    console.log("\nFunção de chamada imediata: ");
    return a*b;
})(4,6);
console.log("Resultado da função anônima chamada imediatamente: " + resultadoImediato);