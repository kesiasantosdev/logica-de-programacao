let a = parseFloat(prompt("Digite o valor para A:"));
let b = parseFloat(prompt("Digite o valor para B:"));
let c = parseFloat(prompt("Digite o valor para C:"));

let soma = a + b + c;
let quadradoDaSoma = soma * soma;

alert(
  "RESULTADO DO CÁLCULO\n\n" +
  "Valores lidos: A = " + a + ", B = " + b + ", C = " + c + "\n" +
  "Soma (A + B + C): " + soma + "\n\n" +
  "Quadrado da soma: " + quadradoDaSoma
);