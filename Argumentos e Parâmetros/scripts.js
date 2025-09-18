/*
    - Parâmetro: é a variavel (escopo da função) que irá
    receber um valor em uma função.
    -argumentos: é o valor que é passado para a função.
*/ 
//Passando o parâmetro username.

function message(username){
  console.log("Olá", username)
}

//Passando argumentos 
message("Didio") 
message("Antonio")

// A ordem importa primeiro vem o A e dps vem o B
function sum(a, b){
  console.log(a + b)
}


sum(10,3)
sum(21, 21)


function jointext(text1, text2 = "", text3 = ""){
  console.log(text1, text2, text3)
}

jointext("didio","villaça","Cardoso")
jointext("villaça","didio","Cardoso")
jointext("didio")
// A ordem importa !!!!!!!!!!!!!!!!