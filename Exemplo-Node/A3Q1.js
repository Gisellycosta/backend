import PromptSync from "prompt-sync"
const prompt = PromptSync()

let animais= ['leão','girafa','macaco','onça','elefante']
console.log('Lista de Animais: ' ,animais)
let qdade =Number(prompt('Quer inserir quntos animais?'))

for(let i=1; i<=qdade; i++){
    animais.push(prompt('Digite o nome do animal: '))
}
console.log('Animais;', animais)
console.log('Quantidade de animais : ', animais.length)

let opcao = Number(prompt('Digite 1- Retirar o primeiro animal 2- Rettirar o ultimo animal 3-Buscar animal cadastrado: '))
switch(opcao){

        case 1: animais.shift()
        console.log('Lista de Animais: ' ,animais)
        break
        case 2: animais.pop()
        console.log('Lista de Animais: ' ,animais)
        break
        case 3:let procura = prompt('digite o nome do animal:')
        if(animais.includes(procura)){
        console.log ('Animal encontrado.')
        }
        else {
            console.log('Animal não foi encontrado')

        }
    }