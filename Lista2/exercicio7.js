const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Qual o primeiro número? ', (valor1) => {
    rl.question('Qual o segundo número? ', (valor2) => {

    let n1 = Number(valor1);
    let n2 = Number(valor2);

        if (valor1 > valor2){
            console.log("O valor 1 é maior que o valor 2");
        }else if (valor1 == valor2){
            console.log("Os dois valores são iguais")
        } else{
            console.log("O valor 2 é maior que o valor 1")
        }

        rl.close();})
    })
