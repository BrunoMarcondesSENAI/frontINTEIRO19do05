const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Qual o primeiro numero? ', (n1) => {
    rl.question('Qual o segundo numero? ', (n2) => {
        rl.question('Qual o terceiro numero? ', (n3) => {
        
        let valor1 = Number(n1);
        let valor2 = Number(n2);
        let valor3 = Number(n3);

        let media = (valor1 + valor2 + valor3) / 3;

       
        console.log("A média aritmétrica: " + (media));
       
        rl.close();})
    })
})