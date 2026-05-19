const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Qual o valor em dólares? ', (n1) => {
        
        
        let valor1 = Number(n1);

        let real = valor1 * 5.14;

       
        console.log("O valor em reais é: " + (real));
       
        rl.close();})