// CALLBACK FUNCTION: é uma função passada para outra função como um argumento.

function execute(taskName, callback){
  console.log("executando a tarefa: ", taskName)
  
  callback()
}
function callback(){
  console.log("Tarefa finalizada")
}
 
execute ("Download do arquivo...", callback)


//Criando a função no própio parâmetro.
execute("Upload do arquivo...", function(){

  console.log("Função de callback com uma função anônima.")

}
)


//Arrow function
execute("Excluindo arquivo...", () => {
  console.log("Arquivo exluido!")
})















// ////// 
// function execute(taskName, callback) {
//   console.log("Iniciando a tarefa:", taskName)

//   // Simulando um tempo para terminar (ex: 3 segundos)
//   setTimeout(function () {
//     console.log("Tarefa concluída:", taskName)
    
//     // Chama a função callback depois que terminou
//     callback()
//   }, 3000)
// }

// function callback() {
//   console.log("Agora sim! Callback foi chamado depois da tarefa.")
// }

// execute("Download do arquivo...", callback)

