const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Qual o valor em reais? ', (n1) => {
        
        
        let valor1 = Number(n1);

        let dolar = valor1 / 5.14;

       
        console.log("O valor em dólares é: " + (dolar));
       
        rl.close();})