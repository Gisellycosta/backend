import PromptSync from "prompt-sync"
const prompt = PromptSync()

// let nome = prompt('Digite seu nome:')
// console.log('Nome: ',nome)
let turma = []
for (let i = 0; i<9; i++){
turma[i] = prompt('Digite seu nome:')
}
console.log("Turma: ",turma)
turma[1] = 'z'
console.log ("Turma: ",turma)
turma.push('x')//push adiciona valor no final do array
turma.unshift('M')//unshift adiciona valor no inicio do array
console.log("Turma: ",turma)
console.log('Quantidade de elemntos no Array: ', turma.length)
turma.pop() // retira o valor do final do array
turma.shift()// retira o valor do inicio do array
console.log("Turma: ",turma.toString())
//toString converte os valores do array em texto 
console.log("Laura: ",turma.includes('Laura'))
//includes verificar se o valor passando este dentro do array
console.log("A: ",turma.includes('a'))
console.log("Giselly: ", turma.indexOf('Giselly'))
console.log("Giselly: ",turma.indexOf('g'))
console.log("Turma ao contrario: ",turma.reverse())
//invrete a ordem do array de trás pra frente
let texto = 'Programação é bom demais!'
console.log('Array Novo: ', texto.split(' '))

