let cotacaoDolar = parseFloat(prompt("Digite a cotação do dólar (R$):"));
let qtdDolares = parseFloat(prompt("Digite a quantidade de dólares (US$):"));
let valorEmReais = qtdDolares * cotacaoDolar;

alert("US$ " + qtdDolares.toFixed(2) + " equivalem a R$ " + valorEmReais.toFixed(2));