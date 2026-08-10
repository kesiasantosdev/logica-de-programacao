let tempo = parseFloat(prompt("Digite o tempo gasto na viagem (em horas):"));
let velocidade = parseFloat(prompt("Digite a velocidade média (em km/h):"));
let distancia = tempo * velocidade;
let litrosUsados = distancia / 12;

alert(
  "Velocidade média: " + velocidade + " km/h\n" +
  "Tempo gasto: " + tempo + " hora(s)\n" +
  "Distância percorrida: " + distancia + " km\n" +
  "Litros de combustível usados: " + litrosUsados.toFixed(2) + " L"
);