let cotacao = parseFloat(prompt("Digite o valor da cotação do dólar (ex: 5.00):"));
let valorEmReal = parseFloat(prompt("Digite a quantidade de reais que você possui (R$):"));

let dolares = valorEmReal / cotacao;

alert(
  "RESULTADO DA CONVERSÃO\n\n" +
  "Valor em Reais: R$ " + valorEmReal.toFixed(2) + "\n" +
  "Cotação informada: R$ " + cotacao.toFixed(2) + "\n\n" +
  "Valor convertido em Dólares: US$ " + dolares.toFixed(2)
);