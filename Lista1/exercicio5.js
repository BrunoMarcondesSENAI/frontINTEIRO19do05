const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Qual a altura do retângulo? ', (valor1) => {
    rl.question('Qual a largura do retângulo? ', (valor2) => {
        
        let n1 = Number(valor1);
        let n2 = Number(valor2);

       
        console.log("A área do retângulo é: " + (valor1 * valor2));
       
        rl.close();})
})