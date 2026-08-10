let a = parseInt(prompt("Digite o valor para A (inteiro):"));
let b = parseInt(prompt("Digite o valor para B (inteiro):"));

let diferenca = a - b;

let resultado = diferenca * diferenca;

alert(
  "RESULTADO DO CÁLCULO\n\n" +
  "Valor de A: " + a + "\n" +
  "Valor de B: " + b + "\n" +
  "Diferença (A - B): " + diferenca + "\n\n" +
  "Quadrado da diferença: " + resultado
);