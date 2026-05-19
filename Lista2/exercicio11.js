const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Qual é o mês? ', (valor1) => {
    
    let n1 = Number(valor1);
        
    switch (valor1) {

case "12":
case "1":
case "2":
    console.log("É Verão!")
break;

case "3":
case "4":
case "5":
    console.log("É Outono!")
break;

case "6":
case "7":
case "8":
    console.log("É Inverno!")
break;

case "9":
case "10":
case "11":
    console.log("É Primavera!")
break;

default:
    console.log("Insira um valor válido...")


}

        rl.close();})