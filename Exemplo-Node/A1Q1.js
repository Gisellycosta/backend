import PromptSync from "prompt-sync"
const prompt = PromptSync()

console.log('Responda as perguntascom 1-sim ou 2-não')
let p1 = Number(prompt('Você telefonou para a vitima?'))
let p2 = Number( prompt('Você esteve no local do crime?'))
let p3 = Number (prompt('Você mara perto da vitima?'))
let p4 =Number (prompt ('você devia a vitima?'))
let p5 = Number( prompt('Você ja trabalhou com a vitima?'))

let sim=0

if(p1===1){
    sim= sim+1
}if(p2===1){
    sim= sim+1
}if(p3===1){
    sim= sim+1
}if(p4===1){
    sim= sim+1
}if(p5===1){
    sim= sim+1
}
if(sim === 2){
 console. log('Você é suspeito no crime!')
} else if(sim === 3 || sim === 4){
    console.log ('Você é cúmplice no crime!')
}else if(sim === 5){
    console.log('Você é culpado no crime!')
}else{
    console.log('Você é inocente no crime!')
}