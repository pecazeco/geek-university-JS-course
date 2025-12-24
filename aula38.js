// aula 38 e aula de tratamento de erro
const prompt = require("prompt-sync")({ sigint: true });

// const a = 3
console.log("\n"+ a) // da undefined e nao da erro pois a eh declarada como var depois no codigo 

for(let i=0; i<5; i++){

    if(i%2==0){
        let a = 2
        console.log(i + " - " + a)  // funciona declarar duas vezes (mesmo como let ou const) o a pois estao em escopos diferentes  (um no if outro no else)
    }else{ 
        var a = 5 // let a = 5 
            /* sendo declarada como let, a linha 19 da undefined sem dar erro. 
            mas so nao da erro pois a eh declarada como var na linha 30. Ja quando eh declarada como var eh impresso 
            o valor de 5 na linha 22 */
        console.log(i + " - " + a)
    }

}

console.log("\n"+ a) // quando a eh declarada como var na linha 13, 
    /* o valor impresso aqui eh 5, pois, mesmo o ultimo valor atribuido a a no laço for sendo 2, 
    este eh declarado como let e, como tal, nao tem escopo global. como na penultima vez o a eh declarado como var a=5, 
    esse eh o valor que eh impresso aqui (dado seu escopo global) */

// console.log("\n"+i) // da erro pois a let i foi declarada em outro escopo

a = 4 // var a = 4 // let a = 4 // 
/* se colocar let aqui da erro (imagino que se deva a ele ser declarado como var, mesmo que em um outro escopo).
Mas eh estranho
*/
console.log(a)

/*
let b = 3
var b = 3
*/ // isso aqui da erro, pois ja foi declarada a variavel nesse mesmo escopo

/*
var b = 3
let b = 3
*/ // isso aqui da erro, pois ja foi declarada a variavel nesse mesmo escopo

var b = 7
if (1){
    let b = 6
    console.log(`\nb = ${b}`) // aqui vai 6
} 
console.log(`b = ${b}`) // aqui vai 7 (pois o valor do escopo do if ja foi apagado)

/* isso nao da erro pois eh como se esse b fosse outra variavel, mesmo ja existindo uma b global, 
nao da erro declara-la de novo dentro do bloco if */

/*
let b = 7
try{
    if(1)
        var b = 6
        console.log("\n"+ b)
}catch(error){
    console.log(error.name)
    console.log("aqui da erro pois b ja fi declarado no escopo global (declarar com var sempre eh declarar no escopo global")
}
*/

var c = 4
console.log(c)
var c = 1
console.log(c)
// desde que seja declarada novamente como var, vc pode declarar duas vezes a mesma variavel var

/*
try{
    let d = 4;
    let d = 1;
}catch(error){
    console.log(error.name+"\n")
    console.log("ele nao te deixa declarar duas vezes a mesma variavel com let, mesmo declarando novamente como let")
}
*/
