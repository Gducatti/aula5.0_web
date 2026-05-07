function verificarPar() {
let numero = prompt('Digite um número: ');
    
if (isNaN(numero)) {
    alert('ERRO! digite novamente.');
return;
}
if (numero % 2 === 0) {
    alert(`O número ${numero} é par.`);
} else {
    alert(`O número ${numero} é impar.`);
}
}
verificarPar();
verificarPar();
verificarPar();



let num1 = parseInt(prompt('Insira o primeiro múmero: '));
let num2 = parseInt(prompt('Insira o segundo múmero: '));
let op = prompt("Escolha a operação:\n+ \n- \n* \n/");

function calcular(num1, num2, op){
    if (op == '+'){
        return num1 + num2; 
    } 
    else if (op == '-'){
        return num1 - num2;
    } 
    else if (op == '*'){
        return num1 * num2;
    } 
    else if (op == '/'){
        return num1 / num2;
    }
    else{
        return 0;
    }
} 

alert(calcular(num1, num2, op));



const somar = (a, b) => a + b;
const subtrair = (a, b) => a - b;
const calcularICMS = x => x * 0.21;

let precoProduto = 500;
let desconto = 50;

const icms = calcularICMS(precoProduto);
const soma = somar(precoProduto, icms);
const novoPreco = subtrair(soma, desconto);
alert(novoPreco);