function Pessoa(n, s, r = "humano"){ // s eh o sexo (precisa ser h ou m) e n eh o nome

// Privado
    
    // Parametros
    let peso = undefined 
    switch(r){
        case "humano":
            peso = 2
            break
        case "cachorro":
            peso = 1
            break
        default:
            console.log("Raça nao cadastrada. Peso inicial indefinido")
    }
    let idade = 0 

    // Funcoes
    let showPessoa = () => { // os parametros publicos precisam ser chamados com this 
        console.log(`Nome: ${this.nome} \nSexo: ${this.sexo} \nRaça: ${this.raca} \nPeso: ${peso} \nIdade: ${idade}`)
    }

// Publico 

    // Parametros
    this.nome = n
    this.raca = r
    if( s == "m" || s == "f" )
        this.sexo = (s == "m")? "masculino" : "feminino"
    else 
        throw("O parametro sex precisa ser como m ou f")

    // Funcoes
    this.engordar = function(kg){
        peso+=kg
        console.log(`${this.nome} engordou ${kg}kg !! \n Parametros atualizados:`)
        showPessoa()
    }

    this.getIdade = () => {
        return idade
    }

    this.getPeso = function(){
        return peso
    }

    this.aniversario = function(){
        idade++
        console.log(`${this.nome} fez aniversário!`)
        showPessoa()
    }
}

const Bianca = new Pessoa("Bianca", "f", "humano") // nao tendo o terceiro parametro, eh humano
//console.log(Bianca)
console.log(`Peso inicial: ${Bianca.getPeso()}`)
//Bianca.showPessoa() // da erro por ser uma funcao privada
Bianca.engordar(3)

const Toddy = new Pessoa("Toddy", "m", "cachorro")
console.log("\n",Toddy)
console.log(`Peso inicial: ${Toddy.getPeso()}`)
Toddy.engordar(2)

console.log(Toddy.getIdade())
Toddy.aniversario()
Toddy.aniversario()