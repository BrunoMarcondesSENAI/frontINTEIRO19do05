const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Qual é o valor? ', (valor1) => {
    
        
        let n1 = Number(valor1);
        if (valor1 >0){
            console.log("O valor é positivo");
        }else{
            console.log("O valor é negativo")
        }

        
        

        rl.close();})
