// Arrow Funtion ( Função de seta.)
const showMessage = () => {
  console.log("olá")
}
console.log(showMessage)
showMessage()

const showMessage1 = (username, email) => {
  console.log("Olá,", username, "Seu e-mail é:", email)

// Interpolação
  console.log(`Olá, ${username}. Seu e-mail é: ${email}.`)
}

showMessage1("Didio", "didi@yahoo")