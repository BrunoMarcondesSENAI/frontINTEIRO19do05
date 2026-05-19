const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Qual é o valor? ', (valor1) => {
    
        
        let n1 = Number(valor1);
        if (valor1 == "1" || valor1 == "7"){
            console.log("É final de semana");
        }else{
            console.log("É dia de semana")
        }

        rl.close();})
