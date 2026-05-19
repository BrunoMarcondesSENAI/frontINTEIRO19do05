const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Qual é a sua idade? ', (valor1) => {
    
        
        let n1 = Number(valor1);
        if (valor1 >= 18){
            console.log("Maior de idade");
        }else{
            console.log("Menor de idade")
        }

        rl.close();})
