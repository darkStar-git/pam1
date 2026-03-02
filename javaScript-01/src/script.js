document.getElementById("calcular").addEventListener("click", function() {
  const tabela = document.querySelector(".tabelaNotas tbody");

  for (let linha of tabela.rows) {
    let notas = [];
    // pega os valores das 3 notas fixas
    for (let i = 1; i <= 3; i++) {
      let valor = parseFloat(linha.cells[i].textContent) || 0;
      notas.push(valor);
    }

    // calcula média
    let media = notas.reduce((soma, valor) => soma + valor, 0) / notas.length;
    linha.querySelector(".media").textContent = media.toFixed(1);

    // define situação
    let situacaoCell = linha.querySelector(".situacao");
    situacaoCell.className = "situacao"; // limpa classes anteriores

    if (media >= 7) {
      situacaoCell.textContent = "Aprovado!!";
      situacaoCell.classList.add("aprovado");
    } else if (media > 4 && media < 6) {
      situacaoCell.textContent = "Recuperação";
      situacaoCell.classList.add("recuperacao");
    } else {
      situacaoCell.textContent = "Reprovado";
      situacaoCell.classList.add("reprovado");
    }
  }
});
