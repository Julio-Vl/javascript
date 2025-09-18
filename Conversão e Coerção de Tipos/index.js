/*
Conversão de tipos ( types casting ou type conversion):
ocorre quando você explicitamente transforma um valor de um tipo para outro. Isso é feito para realizar a conversão.

Coerção de tipos:
acontece de forma automática (implicitamente.)
O JavaScript
tenta automaticamente converter um dos valores para um tipo compatível antes de realizar a operação.
*/


let value = "9"
console.log(typeof (value))
console.log(typeof Number (value))

let age = 18
console.log(typeof age.toString())
console.log(typeof String(age)) 

let option = 1 //0 ele considera como falso, agora -25 ou 55 sao verdadeiros.
console.log(Boolean(option))
console.log(typeof Boolean(option))



// Coerção de tipos
//Exemplo de coerção
console.log(typeof ("10" + 5))