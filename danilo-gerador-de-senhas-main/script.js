const inputPassword = document.querySelector('#password')

const inputLenght = document.querySelector('#password-lenght')

document.querySelector('#copy-1').addEventListener('click',copy)
document.querySelector('#copy-2').addEventListener('click',copy)

let inputLenghtValue = 8


function generatePassword() {
  const chars = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ123456789?!@&*()[]'

  let password = ''

  for (let i = 0; i < inputLenghtValue; i++) {

    const randomNumber = Math.floor(Math.random() * chars.length)

    password += chars.substring(randomNumber, randomNumber + 1)
  }

  inputPassword.value = password

}
 
function copy(){

  navigator.clipboard.writeText(inputPassword.value)
}


inputLenght.addEventListener('input', function () {

  inputLenghtValue = inputLenght.value
  generatePassword()

  console.log(inputLenghtValue)

} )

generatePassword()