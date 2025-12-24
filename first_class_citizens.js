function sum(a,b){
    return a+b
}

function imprimir(x){
    console.log(x)
}


let x = sum

imprimir(x)

imprimir(x(2,3))

// x = sum(4,5) erro 

const vars = [5, 6]

let v = x

imprimir(v(5,6))
imprimir(v(vars))

const [vars1, vars2] = vars   // destructig

imprimir(v(vars1,vars2))

function yf(x){
    imprimir(sum(1,x))
}

yf(90)



const xx = [4,5,3.5,true,x,yf,v,sum]

imprimir("\n\n")

xx.forEach(function(n){
    imprimir(typeof(n))
})