const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Qual o preço do produto? ', (n1) => {
    rl.question('Qual o valor do desconto? (Em porcentagem) ', (n2) => {
        
        
        let valor1 = Number(n1);
        let valor2 = Number(n2);

        let media = valor1 - (valor1 * (valor2 / 100));

       
        console.log("O valor total foi: " + (media));
       
        rl.close();})
    
})