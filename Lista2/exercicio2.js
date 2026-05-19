const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Qual é a temperatura? ', (valor1) => {
    
        
        let n1 = Number(valor1);
        if (valor1 >=30){
            console.log("Está quente");
        }else if (valor1 <=15){
            console.log("Está frio")
        } else {
            console.log("Está numa temperatura mediana")
        }

        rl.close();})
