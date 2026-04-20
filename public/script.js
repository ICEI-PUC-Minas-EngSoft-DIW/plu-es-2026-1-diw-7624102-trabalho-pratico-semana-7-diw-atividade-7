let nome = prompt("Digite seu nome:");

let renda = Number(prompt("Digite sua renda mensal:"));
while (isNaN(renda)) {
    renda = Number(prompt("Valor inválido! Digite sua renda mensal novamente:"));
}

let qtdDespesas = Number(prompt("Quantas despesas deseja informar? (1 a 5)"));
while (isNaN(qtdDespesas)) {
    qtdDespesas = Number(prompt("Valor inválido! Digite a quantidade de despesas novamente:"));
}

if (qtdDespesas < 1) {
    qtdDespesas = 1;
} else if (qtdDespesas > 5) {
    qtdDespesas = 5;
}

let totalDespesas = 0;

for (let i = 1; i <= qtdDespesas; i++) {
    let despesa = Number(prompt("Digite o valor da Despesa " + i + ":"));

    while (isNaN(despesa)) {
        despesa = Number(prompt("Valor inválido! Digite novamente a Despesa " + i + ":"));
    }

    totalDespesas += despesa;
}

let sobra = renda - totalDespesas;
let mensagem = "";

if (totalDespesas > renda) {
    mensagem = "⚠️ Atenção: você gastou mais do que ganhou.";
} else {
    if (sobra >= renda * 0.30) {
        mensagem = "✅ Ótimo: boa margem de sobra.";
    } else {
        mensagem = "🙂 Ok: dá para melhorar a sobra.";
    }
}

let resultado =
"===== RESUMO FINANCEIRO =====\n" +
"Nome: " + nome + "\n" +
"Renda: R$ " + renda.toFixed(2) + "\n" +
"Total de despesas: R$ " + totalDespesas.toFixed(2) + "\n" +
"Sobra: R$ " + sobra.toFixed(2) + "\n" +
"Classificação: " + mensagem;

alert(resultado);

console.log(resultado);