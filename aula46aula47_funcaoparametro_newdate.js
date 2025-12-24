const prompt = require("prompt-sync")({ sigint: true });

function idade( 
    ano_nasc = 2001, // eu ainda nao sei como colocar valroes default, so estou brincando pra ver se eh assim  -- update: vi na aula 47 que de fato eh assim
    ano_personalizado = new Date().getFullYear()){

        ano_nasc = parseFloat(ano_nasc)
        ano_personalizado = parseFloat(ano_personalizado) 
        
        if (Number.isSafeInteger(ano_nasc) && Number.isSafeInteger(ano_personalizado)) // update: condicao adicionada apos para evitar erros de usuario
            return ano_personalizado - ano_nasc 
        else 
            throw("Voce deve inserir um valor numerico e inteiro")
}


let ano = prompt("Diga o seu ano de nascimento: ") 
let ano_base = prompt("Diga em qual ano deseja calcular: ")

console.log(`O padrão tem ${idade()}`)
console.log(`Você tem ${idade(ano)}`)
console.log(`Você teria ${idade(ano,ano_base)}`)
console.log(`O padrao teria nesse ano teria ${idade(undefined,ano_base)}`)  // isso eh pra utilizarmos o valor padrao do primeiro parametro


let minutos = ("0"+(new Date().getMinutes())).slice(-2)
let horas = ("0"+(new Date().getHours())).slice(-2)

const data = `\nSão ${horas}:${minutos}` 
console.log(data)

let minutosUTC = ("0"+(new Date().getUTCMinutes())).slice(-2)
let horasUTC = ("0"+(new Date().getUTCHours())).slice(-2)

const dataUTC = `No horário mundial, são ${horasUTC}:${minutosUTC} \n` 
console.log(dataUTC)


