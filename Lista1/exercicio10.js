const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Qual o comprimento da caixa? ', (n1) => {
    rl.question('Qual a largura da caixa? ', (n2) => {
        rl.question('Qual a altura da caixa? ', (n3) => {
        
        let valor1 = Number(n1);
        let valor2 = Number(n2);
        let valor3 = Number(n3);

        let media = valor1 * valor2 * valor3;

       
        console.log("O volume da caixa é: " + (media));
       
        rl.close();})
    })
})