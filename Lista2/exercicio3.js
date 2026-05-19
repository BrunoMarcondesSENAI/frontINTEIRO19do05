const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Qual é o valor? ', (valor1) => {
    
    let n1 = Number(valor1);
        
    switch (valor1) {

case "1":
    console.log("Domingo")
break;

case "2":
    console.log("Segunda")
break;

case "3":
    console.log("Terça")
break;

case "4":
    console.log("Quarta")
break;

case "5":
    console.log("Quinta")
    break;

case "6":
    console.log("Sexta")
    break;

case "7":
    console.log("Sábado")
    break;
default:
    console.log("Insira um valor válido...")



}

        rl.close();})
