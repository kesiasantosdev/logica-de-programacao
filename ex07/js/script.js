let a = parseInt(prompt("Digite o valor para A:"));
let b = parseInt(prompt("Digite o valor para B:"));
let c = parseInt(prompt("Digite o valor para C:"));
let d = parseInt(prompt("Digite o valor para D:"));

let somaAB = a + b;
let somaAC = a + c;
let somaAD = a + d;
let somaBC = b + c;
let somaBD = b + d;
let somaCD = c + d;

let multAB = a * b;
let multAC = a * c;
let multAD = a * d;
let multBC = b * c;
let multBD = b * d;
let multCD = c * d;

alert(
  "RESULTADOS DAS SOMAS\n" +
  "A + B = " + somaAB + "\n" +
  "A + C = " + somaAC + "\n" +
  "A + D = " + somaAD + "\n" +
  "B + C = " + somaBC + "\n" +
  "B + D = " + somaBD + "\n" +
  "C + D = " + somaCD + "\n\n" +
  "RESULTADOS DAS MULTIPLICAÇÕES\n" +
  "A * B = " + multAB + "\n" +
  "A * C = " + multAC + "\n" +
  "A * D = " + multAD + "\n" +
  "B * C = " + multBC + "\n" +
  "B * D = " + multBD + "\n" +
  "C * D = " + multCD
);