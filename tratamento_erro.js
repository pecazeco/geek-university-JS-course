function dividir(n1,n2){
    if ( n2!=0 )
        return n1/n2
    else 
        throw("demoninador (n2) deve ser não nulo")
}


console.log(dividir(5,2))

console.log(dividir(5,0))


