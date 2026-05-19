const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Qual o primeiro número? ', (valor1) => {
    rl.question('Qual o segundo número? ', (valor2) => {
        rl.question('Qual operação você quer fazer? \n 1 = + \n 2 = - \n 3 = * \n 4 = /', (valor3)=> {

    let n1 = Number(valor1);
    let n2 = Number(valor2);
    let n3 = Number(valor3);

        switch (valor3) {

case "1":
    console.log((valor1 + valor2))
    rl.close(); 
break;

case "2":
    console.log((valor1 - valor2))
    rl.close(); 
break;

case "3":
    console.log((valor1 * valor2))
    rl.close(); 
break;

case "4":
    console.log((valor1 / valor2))
    rl.close(); 
break;

default:
    console.log("Erro")

       }
        rl.close(); 
        })
    })
}) 
