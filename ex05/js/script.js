let valor = parseFloat(prompt("Digite o valor original da prestação (R$):"));
let taxa = parseFloat(prompt("Digite a taxa de juros (%):"));
let tempo = parseFloat(prompt("Digite o tempo de atraso:"));
let prestacao = valor + (valor * (taxa / 100)) * tempo;

alert("O valor da prestação atualizado é: R$ " + prestacao.toFixed(2));