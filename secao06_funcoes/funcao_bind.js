
globalThis = {
    firstName: "globalFirstName",
    lastName: "globalLastName"
}

const person1 = { // an object
    firstName: "Pedro",
    lastName: "da Silva",
    boyfriend: "fernando",
    //fullName: this.firstName + " " + this.lastName // assim pois, para fazer o bind, eh necessario o atributo ser uma funcao
    personFullName: function(){ // metodos devem ser declarados de forma literal, e nao como arrow functions
        return this.firstName + " " + this.lastName
    }, 
}
  
const dog1 = { // an object
    firstName:"Toddy",
    lastName: "Azevedo",
    favourite_toy: "monkey"  
}
  

// Printando o objeto antes de usar a funcao bind(), percebe-se que nao ha o atributo fullName em dog1

console.log(person1)
console.log(person1.personFullName())
console.log(dog1)


// usando a funcao bind para adicionar o atributo fullName ao objeto dog1

dog1.dogFullName = person1.personFullName.bind(dog1);
//dog1.dogFullName = () => person1.personFullName() // isso aqui nao funciona pois o this da funcao original nao aponta pro dog1, e sim pro person1, por estar no escopo desta. entao oq vai acontecer aqui eh atribuir o nome inteiro de person1 a dog1

console.log(dog1.dogFullName())
console.log(dog1) // agora existe o atributo fullName

