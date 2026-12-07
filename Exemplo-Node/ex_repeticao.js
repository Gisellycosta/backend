import PromptSync from "prompt-sync"
const prompt = PromptSync()

let num=Number(prompt('Digite um numero para a tabuada:'))
let op = prompt('Digite a operação: + Soma, - subtração, * Multiplicação, /divisão')
for(let i=1; i<=10; i++){
    switch(op){
        case '+':
            console.log(num ,'x ',i,'=',num+i)
            break
            case '-':
            console.log(num ,'x ',i,'=',num-i)
            case '*':
             console.log(num ,'x ',i,'=',num*i)
            break
            case '/':
                console.log(num ,'x ',i,'=',num/i)
            break
            default:
            console.log('Operador invalido')
    }
    

}