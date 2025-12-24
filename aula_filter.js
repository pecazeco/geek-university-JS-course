numeros = [0,2,0,-1,1,6]

pares = numeros.filter(function(valor, index){
    if (index<numeros.length-1)
        return valor + numeros[index+1]
    return 1
})

console.log(pares)

console.log(numeros.filter(function(valor){return valor}))