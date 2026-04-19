function iniciarSimulador() {
    let nome = prompt("Qual é o seu nome?");
    if (!nome) return; // Cancela se o usuário fechar o prompt

    let rendaInput = prompt("Informe sua renda mensal:");
    while (isNaN(Number(rendaInput)) || rendaInput === "" || rendaInput === null) {
        rendaInput = prompt("Digite um número válido para a renda:");
    }
    let renda = Number(rendaInput);

    let qtdInput = prompt("Quantidade de despesas (1 a 5):");
    while (isNaN(Number(qtdInput)) || qtdInput === "" || qtdInput === null) {
        qtdInput = prompt("Digite um número válido para a quantidade:");
    }
    let qtdDespesas = Number(qtdInput);

    if (qtdDespesas < 1) qtdDespesas = 1;
    if (qtdDespesas > 5) qtdDespesas = 5;

    let totalDespesas = 0;
    for (let i = 1; i <= qtdDespesas; i++) {
        let valorInput = prompt("Valor da despesa " + i + ":");
        while (isNaN(Number(valorInput)) || valorInput === "" || valorInput === null) {
            valorInput = prompt("Digite um número válido para a despesa " + i + ":");
        }
        totalDespesas += Number(valorInput);
    }

    let sobra = renda - totalDespesas;
    let mensagemClassificacao = "";

    if (totalDespesas > renda) {
        mensagemClassificacao = "⚠️ Atenção: você gastou mais do que ganhou.";
    } else {
        if (sobra >= (renda * 0.30)) {
            mensagemClassificacao = "✅ Ótimo: boa margem de sobra.";
        } else {
            mensagemClassificacao = "🙂 Ok: dá para melhorar a sobra.";
        }
    }

    let resultado = `
    Nome: ${nome}
    Renda: R$ ${renda.toFixed(2)}
    Total de Despesas: R$ ${totalDespesas.toFixed(2)}
    Sobra: R$ ${sobra.toFixed(2)}
    Status: ${mensagemClassificacao}
    `;

    alert(resultado);
    console.log(resultado);
    
    // Atualiza o texto na tela também para ficar mais profissional
    document.getElementById("instrucao").innerText = "Simulação concluída! Veja o resultado no alerta.";
}