let minhaPromessa = new Promise((resolve, reject) => {

let sucesso = false;

if (sucesso) {

resolve("Game executado!");

} else {

reject("Erro ao executar o game!");
}

});

minhaPromessa.then(result => {

console.log(result);

}).catch(error => {

console.error(error);

}).finally(() => {

console.log("A operação foi finalizada");

});