// Aula 35 - Map

// Usando map
var vetor = [1, 2, 4, 5, 9];

quadrado = vetor.map(function(valor){
    return valor**2
})

console.log(quadrado)

// Usando forEach

var quadradoFor = [];

vetor.forEach(function(valor, index){
    quadradoFor[index] = valor**2
})

console.log(quadradoFor);

// so teste

var vetor2;

// vetor2 = 2*vetor; // nao da bom

vetor2 = vetor + " - " +  vetor;

console.log(typeof(vetor2))

/*
vetor2.forEach(function(x){
    console.log(x)
})
*/





