const array = [2,4,1,0,10,12,5]

let array_modificado_map = array.slice() // o slice, nesse caso, te permite copiar o array, sem apontar pra ele em alteracoes do novo array cópia
array_modificado_map.map(power)
console.log(`\nArray modificado pelo map: ${array_modificado_map}`) // o array mudou mesmo sem atribuir o map a ele
console.log(`Array original: ${array}`)

let array_modificado_forEach = array.slice()
array_modificado_forEach.forEach(power)
console.log(`\nArray modificado pelo forEach: ${array_modificado_forEach}`) // usando essa tecnica, vc consegue alterar o array original mesmo com o foreach (lembrando que esse metodo inclusive retorna undefined)
console.log(`Array original: ${array}`)

function power(x,i,array){ // usando o ultimo parametro (array) vc consegue moficiar o array original por meio de map ou forEach
    array[i] = x**2
}

// Map cria uma copia do original ou um ponteiro? Cria uma copia e nao altera o original

let array_novo = array.map((x) => x) 

console.log("\nArray novo:",array_novo)
array_novo = array.map( (x) => 2*x )
console.log("Array copia dobrado:",array_novo)

console.log("Array original alterou?",array) // nao alterou!!! 