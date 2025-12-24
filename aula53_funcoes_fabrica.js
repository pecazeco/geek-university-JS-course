function Pessoa(n, s, r){ // s eh o sexo (precisa ser h ou m) e n eh o nome

    // Privado
        
        // Parametros
        let peso = undefined 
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
// ^^^ funcao quase totalmente copiada da aula 51

function criar_homem(n){
    return new Pessoa(n,"m","humano") // função fábrica, que retorna um objeto
}

let homens = ["Pedro", "Carlinhos", "Fernando", "Lúcio", "Guilherme"]

let [homem1, homem2, homem3, homem4, homem5] = homens.map( (nom) => criar_homem(nom) )

console.log(homem4, typeof(homem4)) // esse eh o objeto Pessoa homem com nome Lúcio
console.log(homem1, typeof(homem1)) // esse eh o objeto Pessoa homem com nome Pedro







