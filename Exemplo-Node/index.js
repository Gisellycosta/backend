import PromptSync from "prompt-sync"
const prompt = PromptSync()

console.log('iniciando node.js...')

console.log('tester')

let nome= "Giselly"
let sobrenome = "Costa"

console.log('Ola', nome , sobrenome)

let num1=10
let num2=20

console.log('soma:', num1+num2)
console.log(`texto $(num1 + num2)`)

num1=  Number (prompt('Digite um numero: '))
num2=  Number (prompt('Digite um numero: '))

let mult = num1 * num2

console.log ('Multiplicação: ',mult)

if(mult > 100){
    console.log('Resultado maior que 100')
}else{
    console.log('Resultado menor que 100')
}
nome =prompt('Digite seu nome:')

if(nome ==='Giselly'){
    console .log('login liberado!')
}else{
    console.log ('login incorreto!')
}