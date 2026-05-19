const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Quantos KwH você consumiu? ', (n1) => {
    rl.question('Qual o valor do KwH? ', (n2) => {
        
        
        let valor1 = Number(n1);
        let valor2 = Number(n2);

        let media = valor1 * valor2;

       
        console.log("O valor total foi: " + (media));
       
        rl.close();})
    
})