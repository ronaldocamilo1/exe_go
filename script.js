// Exercício 1 - Crescimento Populacional
function ex1() {
  let populacaoA = 80000;
  let populacaoB = 200000;
  let anos = 0;

  while (populacaoA < populacaoB) {
    populacaoA *= 1.03;
    populacaoB *= 1.015;
    anos++;
  }

  document.getElementById("res1").innerText =
    `Serão necessários ${anos} anos para A ultrapassar ou igualar B.`;
}

// Exercício 2 - Pares e Ímpares
function ex2() {
  let entrada = document.getElementById("numeros2").value;
  let numeros = entrada.split(",").map(Number);
  let pares = 0, impares = 0;

  numeros.forEach(num => {
    if (num % 2 === 0) pares++;
    else impares++;
  });

  document.getElementById("res2").innerText =
    `Pares: ${pares} | Ímpares: ${impares}`;
}

// Exercício 3 - Menor, Maior e Soma
function ex3() {
  let entrada = document.getElementById("numeros3").value;
  let numeros = entrada.split(",").map(Number);

  let menor = Math.min(...numeros);
  let maior = Math.max(...numeros);
  let soma = numeros.reduce((acc, n) => acc + n, 0);

  document.getElementById("res3").innerText =
    `Menor: ${menor} | Maior: ${maior} | Soma: ${soma}`;
}

// Exercício 4 - Salário Atual
function ex4() {
  let salario = parseFloat(document.getElementById("salario4").value);
  let percentual = 0.015;

  for (let ano = 1996; ano <= new Date().getFullYear(); ano++) {
    salario += salario * percentual;
    percentual *= 2;
  }

  document.getElementById("res4").innerText =
    `Salário atual: R$ ${salario.toFixed(2)}`;
}

// Exercício 5 - Área e Perímetro do Círculo
function ex5() {
  let raio = parseFloat(document.getElementById("raio5").value);
  let area = Math.PI * Math.pow(raio, 2);
  let perimetro = 2 * Math.PI * raio;

  document.getElementById("res5").innerText =
    `Área: ${area.toFixed(2)} | Perímetro: ${perimetro.toFixed(2)}`;
}

// Exercício 6 - Retorno do Investimento
function ex6() {
  let capital = parseFloat(document.getElementById("capital6").value);
  let taxa = parseFloat(document.getElementById("taxa6").value) / 100;
  let tempo = parseInt(document.getElementById("tempo6").value);

  let montante = capital * Math.pow(1 + taxa, tempo);

  document.getElementById("res6").innerText =
    `Montante após ${tempo} meses: R$ ${montante.toFixed(2)}`;
}