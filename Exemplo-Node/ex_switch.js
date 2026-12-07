import PromptSync from "prompt-sync"
const prompt = PromptSync()

let opcao = Number (prompt('Atendimento ao clinte:\nDigite uma opção;1-Consulta.2-Exame, 3-agendamento, 4-Atendimento '))
 
//estrutura escolha 

switch(opcao){
case 1:
    console.log('Faça a marcação da sua consulta!') 
     break
case 2:   
    console.log('marque seu exame!')
    break
case 3:    
    console.log('Visualize seus agendamentos!')
    break
case 4:
    console.log('Fale com um atendente!')
    break
default:
    console.log ('Numero Invalido!')
}