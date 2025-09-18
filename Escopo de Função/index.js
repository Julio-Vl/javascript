// Escopo de Função
showMessage("Olá, didio")

function showMessage(message){
  console.log(message)
  endLine()


  function endLine(){
    console.log("---------------------------")
  }
}


showMessage("Tudo bem ?")

//Não existe neste escopo
endLine()