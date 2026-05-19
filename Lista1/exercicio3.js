const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Qual o valor em Celsius? ', (valor1) => {
   
        
        let n1 = Number(valor1);
       
        console.log("A temperatura em Fahrenheit: " + ((valor1 * 9/5)+32));
        

        rl.close();})