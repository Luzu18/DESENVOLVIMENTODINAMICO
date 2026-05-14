let frutas = ["maça", "banana", "laranja", "uva"];
console.log("Array inicial: " + frutas);
console.log("Comprimento do array: " + frutas.length)

let novoComprimento = frutas.push("manga", "abacate");
console.log("\nArray atualizado push: " + frutas);
console.log("Novo comprimento do array: " + novoComprimento);

let ultimaFruta = frutas.pop();
console.log("\nArray atualizado pop: " + frutas);
console.log("Última fruta removida: " + ultimaFruta);

let primeiraFruta = frutas.shift();
console.log("\nArray atualizado shift: " + frutas);
console.log("Primeira fruta removida: " + primeiraFruta);