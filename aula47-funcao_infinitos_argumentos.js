function somar(){
    let somar = 0
    for (let i=0; i<arguments.length; i++)
        somar+=arguments[i]
    return somar
}

console.log(somar(2,3,4," amor"))

function dividir(a,b){
    if (arguments.length == 2)
        return a/b
    else 
        throw("A função dividir() so aceita 2 parametros") // criei um erro para o caso onde insere mais de 2 parametros
}

// console.log(dividir(2,3,4,2)) // da erro apenas pq eu criei um erro 

console.log(dividir(4,5)+"\n")

function print(){
    for (let i in arguments) // os i's na verdade sao os indices, e nao os termos em si
        console.log(arguments[i])
}

print(2,4,2,8," liberdade ",3,4,19.8)