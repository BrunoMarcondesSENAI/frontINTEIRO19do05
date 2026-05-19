const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Qual é o número? ', (valor1) => {
    
        
        let n1 = Number(valor1);
        if (valor1 >= 1){
            console.log("número positivo");
        }else if(valor1 == 0){
            console.log("o número é zero");
        } else {
            console.log("o número é negativo");
        }

        rl.close();})
