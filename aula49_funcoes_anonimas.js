const array = [1,3,4,5,1,19,0,3.2]

const array_dobro = array.map(function(x){ // funcao lambda/anonima
    return 2*x
})

console.log("array: "+array)
console.log("array dobrado: "+array_dobro)

let array_dobro2 = array.map((x) => 2*x) // map com arrow 

console.log("array dobrado por funcao arrow: "+array_dobro)


let array_quadrado_print = array.map((x,i) => console.log(`array[${i}] quadrado: ${x**2}`)) // atribui undefined pro array pois nao retorna nada
//console.log(array_quadrado_print) // undefined

array_quadrado_print = array.map((x,i) => { // ainda anonima com arrow e printa, mas tbm retorna o array modificado
    const x_2 = x**2
    console.log(`array[${i}] quadrado (que armazena): ${x_2}`)
    return x_2
}) 

// Teste pra ver se armazenou msm
console.log()
console.log(array_quadrado_print) 

// Fazer soma total implicita
let totalSum = 0;
array.forEach( (x) => totalSum += x ) 
// for (let i in array) totalSum += array[i] // forma convencional de fazer essa soma

console.log(`Soma: ${totalSum}`)

