let comprimento = parseFloat(prompt("Digite o COMPRIMENTO da caixa:"));
let largura = parseFloat(prompt("Digite a LARGURA da caixa:"));
let altura = parseFloat(prompt("Digite a ALTURA da caixa:"));

let volume = comprimento * largura * altura;

alert(
  "CÁLCULO DO VOLUME\n\n" +
  "Comprimento: " + comprimento + "\n" +
  "Largura: " + largura + "\n" +
  "Altura: " + altura + "\n\n" +
  "Volume da caixa: " + volume
);