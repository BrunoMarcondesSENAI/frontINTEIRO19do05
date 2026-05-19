const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Qual a primeira nota? ', (n1) => {
    rl.question('Qual a segunda nota? ', (n2) => {
        rl.question('Qual a terceira nota? ', (n3) => {
        
        let valor1 = Number(n1);
        let valor2 = Number(n2);
        let valor3 = Number(n3);

        let media = ((valor1 * 2)+ (valor2 * 3)+ (valor3 * 5)) / 10;

       
        console.log("A média ponderada é: " + (media));
       
        rl.close();})
    })
})