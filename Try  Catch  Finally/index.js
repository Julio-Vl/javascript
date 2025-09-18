
/*try{
  //tenta executar algo
  console.log(result)
}catch(error){
  //Capturar o erro pra tratar.
  //console.log(error)

  console.log("Não foi possivel. Tente novamente mais tarde ")
  console.log(error)
}finally{
  console.log("Fim")
}
*/
let result = 0
try{
  if(result === 0){
    throw new Error("Valor é igual a Zero.")
  }
}catch(error){
console.log(error)
}
finally{
  console.log("Fim")
}