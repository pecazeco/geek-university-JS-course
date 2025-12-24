let x = "global"

function imprimir(a = x){ // imprime oq recebeu e, se nao receber nada, imprime o x global
    console.log(a)
} 

function imprimir2(){ // sempre imprime x global 
    console.log(x)
}

function f(){ 
    let x = "local" // declara variael com mesmo nome da variavel global 
    function imprimir_interno(){ 
        console.log(x)
    }

    imprimir(x) // como foi declarado um x dentro de f(), a variavel que eh passada como parametro aqui eh o x local
    imprimir() // como nao eh passado nenhum parametro aqui e a funcao eh declarada em outro escopo, o x que ela recebe eh o global
    imprimir2() // como essa funcao esta em outro escopo e nao eh passado o x, oq eh impresso eh o x global
    imprimir_interno() // mesmo nao passando o x como parametro, essa funcao foi declarada dentro de f(), ou seja, o x que ela assume eh o local, interno a f()
}

f() 
