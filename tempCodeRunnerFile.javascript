function Pessoa(s, n, r = "humano"){ // s eh o sexo (precisa ser h ou m) e n eh o nome

// Privado
    
    // Parametros
    let peso = 2
    let idade = 0 

    // Funcoes
    let showPessoa = () => { // os parametros publicos precisam ser chamados com this 
        console.log(`Nome: ${this.nome} \nSexo: ${this.sexo} \nRaça: ${this.raca} \nPeso: ${peso} \nIdade: ${idade}`)
    }

// Publico 

    // Parametros
    this.nome = n
    this.raca = r
    if( s == "h" || s == "m" )
        this.sexo = (s == "h")? "homem" : "mulher"
    else 
        throw("O parametro sex precisa ser como h ou m")

    // Funcoes
    this.engordar = function(kg){
        peso+=kg
        console.log(`${this.nome} engordou ${kg}kg !!`)
        showPessoa()
    }

    this.getIdade = function(){
        return idade
    }

    this.getPeso = function(){
        return peso
    }
}

let Pedro = new Pessoa("m","Bianca", "cachorro")
console.log(Pedro)

// Pedro.showPessoa() // da erro por ser uma funcao privada

Pedro.engordar(3)
