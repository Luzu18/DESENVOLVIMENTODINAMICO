let array1 = [3,4,5];
let array2 = [6,7,8];
console.log("Array original", array1);

array1.unshift(1,2);
console.log("\nApós unshift (1, 2):", array1);

let array3 = array1.concat(array2);
console.log("\nArray concatenado:", array3);

array3.splice(5,2, 'a', 'b');
console.log("\nApós splice (5, 2, 'a', 'b'):", array3);

let array4 = array3.slice(3,6);
console.log("\nApós slice(3, 6:", array4);

console.log("\nArray3 original após todas as operações:", array3);