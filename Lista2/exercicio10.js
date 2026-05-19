const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Qual é o seu pedido? \n 1 = Pizza \n 2 = Hambúrger \n 3 = Salada \n', (valor1) => {
    
    let n1 = Number(valor1);
        
    switch (valor1) {

case "1":
    console.log("Você pediu uma pizza")
break;

case "2":
    console.log("Você pediu um hambúrger")
break;

case "3":
    console.log("Você pediu uma salada")
break;

default:
    console.log("Insira um valor válido...")


}

        rl.close();})
