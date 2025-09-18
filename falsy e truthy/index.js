/* 
Falsy quando um valor é considerado false Truthy quando é considerado verdadeiro em contextos onde um boolean é obrigatório( Condicionais e loops)

*/

console.log("### Exemplos de falsy ###")
console.log(false ? "verdadeiro" : "falso")
console.log(-0 ? "verdadeiro" : "falso")
console.log("" ? "verdadeiro" : "falso")
console.log(null ? "verdadeiro" : "falso")
console.log(undefined ? "verdadeiro" : "falso")
console.log(NaN ? "verdadeiro" : "falso")


console.log("### Exemplos de TRUTHY ###")
console.log(true ? "verdadeiro" : "falso")
console.log({} ? "verdadeiro" : "falso")
console.log([] ? "verdadeiro" : "falso")
console.log(1 ? "verdadeiro" : "falso")
console.log(3.23 ? "verdadeiro" : "falso")
console.log("didio" ? "verdadeiro" : "falso")
console.log(" " ? "verdadeiro" : "falso")
console.log("0" ? "verdadeiro" : "falso")|
console.log("false" ? "verdadeiro" : "falso")
console.log(-1 ? "verdadeiro" : "falso")
console.log(Infinity ? "verdadeiro" : "falso")
console.log(-Infinity ? "verdadeiro" : "falso")