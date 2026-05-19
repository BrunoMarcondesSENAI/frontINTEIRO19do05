const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Qual seu peso? ', (valor1) => {
    rl.question('Qual sua altura? ', (valor2) => {
        
        let n1 = Number(valor1);
        let n2 = Number(valor2);

       
        console.log("Seu IMC é igual a: " + (valor1 / (valor2 * valor2)));
       
        rl.close();})
})