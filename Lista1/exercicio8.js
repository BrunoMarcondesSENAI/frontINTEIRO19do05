const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Qual o seu salário? ', (n1) => {
    
        
        let valor1 = Number(n1);

        let bonus = valor1 * 1.1 ;

       
        console.log("O seu salário com bônus é: " + (bonus));
       
        rl.close();
    
})