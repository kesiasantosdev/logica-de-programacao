let a = parseFloat(prompt("Digite o valor para A:"));
let b = parseFloat(prompt("Digite o valor para B:"));
let c = parseFloat(prompt("Digite o valor para C:"));

let quadradoA = a * a;
let quadradoB = b * b;
let quadradoC = c * c;

let somaDosQuadrados = quadradoA + quadradoB + quadradoC;

alert(
  "RESULTADO DO CÁLCULO\n\n" +
  "A² (" + a + " x " + a + ") = " + quadradoA + "\n" +
  "B² (" + b + " x " + b + ") = " + quadradoB + "\n" +
  "C² (" + c + " x " + c + ") = " + quadradoC + "\n\n" +
  "Soma dos quadrados: " + somaDosQuadrados
);