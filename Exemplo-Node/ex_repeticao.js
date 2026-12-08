import PromptSync from "prompt-sync"
const prompt = PromptSync()

let num = Number(prompt('Digite um numero para a tabuada:'))
let op = prompt('Digite a operação: + Soma, - subtração, * Multiplicação, /divisão')
//while
let i = 1
//do while
do{
    switch (op) {
        case '+':
            console.log(num, '+', i, '=', num + i)
            break
        case '-':
            console.log(num, '- ', i, '=', num - i)
            break
        case '*':
            console.log(num, 'x ', i, '=', num * i)
            break
        case '/':
            console.log(num, ': ', i, '=', num / i)
            break
        default:
            console.log('Operador invalido')
    }
   i++
}while(i<=10)
// while
// while (true) {
//     switch (op) {
//         case '+':
//             console.log(num, 'x ', i, '=', num + i)
//             break
//         case '-':
//             console.log(num, 'x ', i, '=', num - i)
//         case '*':
//             console.log(num, 'x ', i, '=', num * i)
//             break
//         case '/':
//             console.log(num, 'x ', i, '=', num / i)
//             break
//         default:
//             console.log('Operador invalido')
//     }
//     if (i === 10) {
//         break
//     }
//     i++ // i =i+1
// }
    //while
    //let i=1
// while(i<=10){
//     switch(op){
//         case '+':
//             console.log(num ,'x ',i,'=',num+i)
//             break
//             case '-':
//             console.log(num ,'x ',i,'=',num-i)
//             case '*':
//              console.log(num ,'x ',i,'=',num*i)
//             break
//             case '/':
//                 console.log(num ,'x ',i,'=',num/i)
//             break
//             default:
//             console.log('Operador invalido')
//    }   
// }
//for
// for(let i=1; i<=10; i++){
   // switch(op){
    //     case '+':
    //         console.log(num ,'x ',i,'=',num+i)
    //         break
    //         case '-':
    //         console.log(num ,'x ',i,'=',num-i)
    //         case '*':
    //          console.log(num ,'x ',i,'=',num*i)
    //         break
    //         case '/':
    //             console.log(num ,'x ',i,'=',num/i)
    //         break
    //         default:
    //         console.log('Operador invalido')
  //  }
    

//}