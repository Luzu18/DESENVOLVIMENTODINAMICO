const a = true;
const b = false;

const resultadoE1 = a && b; //false
const resultadoE2 = a && true; //true
console.log(`true && false: ${resultadoE1}`);
console.log(`true && true: ${resultadoE2}`);


const resultadoOU1 = a || b ;
const resultadoOU2 = a || false;
console.log(`true || false: ${resultadoOU1}`);
console.log(`false || false: ${resultadoOU2}`);


const resultadoNao1 = !a;
const resultadoNao2 = !b;
console.log(`!true: ${resultadoNao1}`);
console.log(`!false: ${resultadoNao2}`);


const resultadocombo1 = (a || b) && !b;
const resultadocombo2 = !(a && b) || a;
console.log(`(true || false) && !false: ${resultadocombo1}`);
console.log(`!(true && false) || true: ${resultadocombo2}`);