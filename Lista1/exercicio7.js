const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Qual o raio do círculo? ', (n1) => {
    
        
        let valor1 = Number(n1);

        let circunferencia = valor1 * 2 * 3.14 ;

       
        console.log("A circunferência do círculo é: " + (circunferencia));
       
        rl.close();
    
})