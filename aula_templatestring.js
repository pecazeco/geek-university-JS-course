const prompt = require("prompt-sync")({ sigint: true });

  nome = prompt("digite seu nome ai: ");
 const idade = prompt("digite sua idade seu veio: ");

console.log(`Ola, amigo. Estou aqui. \nOq eu fiz? Eu fiz ${idade} anos. Caso nao lembre meu nome, sou o ${nome}`)

console.log(`Typeof: ${typeof(nome)} e ${typeof(idade)}`)



