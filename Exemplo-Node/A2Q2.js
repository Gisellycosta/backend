import PromptSync from "prompt-sync"
const prompt = PromptSync()

let continuar
let itenspedido=0
let total=0
let totalpedido=0
do{
    
console.log(`## CARDÁPIO ##
    1- Burguer - R$ 19.50
    2- X-Burguer - R$ 21,50
    3- X-Salada - R$23,50
    4- X-Bacon - R$ 24,50
    5- X-Bacon Egg - 25,50
    6- X-Tudo - R$25,50
    7- caipira - R$22,50`)

    let opcao = Number(prompt('Digite de 1 a 7 para escolher seu pedido:'))
    let qdade = Number(prompt('Digite a qunatiade: '))

    switch(opcao){
        case 1: console.log('Pedido: ',qdade,'Burguer\n Total:',qdade*19,50)
        total= qdade*19,50
        break
        case 2:console.log('Pedido: ',qdade,'X-Burguer\n Total:',qdade*21,50)
        total= qdade*21,50
        break
        case 3:console.log('Pedido: ',qdade,'X-Salada\n Total:',qdade*23,50)
        total=qdade*23,50
        break
        case 4:console.log('Pedido: ',qdade,'X-Bacon\n Total:',qdade*24,50)
        total=qdade*24,50
        break
        case 5:console.log('Pedido: ',qdade,'X-Bacon Egg\n Total:',qdade*25,50)
        total=qdade*25,50
        break
        case 6:console.log('Pedido: ',qdade,'X-Tudo\n Total:',qdade*25,50)
        total=qdade*25,50
        break
        case 7:console.log('Pedido: ',qdade,'Caipira\n Total:',qdade*22,50)
        total=qdade*22,50
        break
         default:
            console.log('Numero Invaledo! Escolha de 1 a 7.')
    }
    totalpedido= totalpedido + total
    itenspedido= itenspedido+qdade
 continuar=prompt('Deseja continuar S ou N?').toLowerCase()

} while( continuar === 's')
console.log('## Nota do pedido ## \nQuantidade de Itens:', itenspedido,'\nTotal pedido: R$',totalpedido)