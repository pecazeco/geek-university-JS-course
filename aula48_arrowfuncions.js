const somar = function(a,b){ // forma convencional 
    return a+b
}


//const somar = (a,b) => { // forma arrow function
//    return a+b
//} 

console.log(somar(3,2))

// somar = somar(3,4) // da erro por termos colocado soma como const

console.log(somar)

//somar(4,2) // da erro pois depois de termos atribuido um valor a somar na linha 7, isso deixou de ser uma funcao

const somar2 = (a,b) => a+b

console.log(somar2(3,5))

//const printarOla = undefined => console.log("\nhello world!!\n") // da certo, mas nao eh comum
const printarOla = () => console.log("\nhello world!!\n")

//function printarOla() { console.log("\nhello world!!\n") }  // seria a forma convencional de fazer por arrow function

printarOla()

