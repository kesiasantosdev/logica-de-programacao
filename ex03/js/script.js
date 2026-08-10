let raio = parseFloat(prompt("Digite o valor do raio da lata:"));
let altura = parseFloat(prompt("Digite o valor da altura da lata:"));
let volume = Math.PI * (raio * raio) * altura;

alert("O volume da lata de óleo é: " + volume.toFixed(2));