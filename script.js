function calcularPrecoComDesconto(precoOriginal, percentualDesconto) {
    const valorDesconto = precoOriginal * (percentualDesconto / 100);
    return precoOriginal - valorDesconto;
}

function calcularValorParcela(valorTotal, quantidadeParcelas) {
    return valorTotal / quantidadeParcelas;
}

function simularRendimento(valorInicial, aporteMensal, taxaMensal, meses) {
    let saldo = valorInicial;
    const taxaDecimal = taxaMensal / 100;

    for (let i = 1; i <= meses; i++) {
        saldo += saldo * taxaDecimal;
        saldo += aporteMensal;
    }

    return saldo;
}

function executarCalculadoraDescontos() {
    const preco = parseFloat(prompt("Informe o preço original do produto (R$):"));
    const desconto = parseFloat(prompt("Informe o percentual de desconto (%):"));

    if (isNaN(preco) || preco <= 0 || isNaN(desconto) || desconto < 0 || desconto > 100) {
        alert("Dados inválidos! Informe um preço maior que zero e um desconto entre 0% e 100%.");
        return;
    }

    const precoFinal = calcularPrecoComDesconto(preco, desconto);
    const valorEconomizado = preco - precoFinal;

    alert(
        "Resultado - Calculadora de Descontos\n\n" +
        `Preço original: R$ ${preco.toFixed(2)}\n` +
        `Desconto (${desconto}%): R$ ${valorEconomizado.toFixed(2)}\n` +
        `Preço final: R$ ${precoFinal.toFixed(2)}`
    );
}

function executarCalculadoraParcelas() {
    const valorTotal = parseFloat(prompt("Informe o valor total da compra (R$):"));
    const parcelas = parseInt(prompt("Informe a quantidade de parcelas:"));

    if (isNaN(valorTotal) || valorTotal <= 0) {
        alert("Valor total inválido! Informe um valor maior que zero.");
        return;
    }

    if (isNaN(parcelas) || parcelas <= 0) {
        alert("Quantidade de parcelas inválida! Informe um número inteiro maior que zero.");
        return;
    }

    const valorParcela = calcularValorParcela(valorTotal, parcelas);

    alert(
        "Resultado - Calculadora de Parcelas\n\n" +
        `Valor total: R$ ${valorTotal.toFixed(2)}\n` +
        `Quantidade de parcelas: ${parcelas}x\n` +
        `Valor de cada parcela: R$ ${valorParcela.toFixed(2)}`
    );
}

function executarSimuladorInvestimentos() {
    const inicial = parseFloat(prompt("Informe o valor inicial do investimento (R$):"));
    const aporte = parseFloat(prompt("Informe o valor do aporte mensal (R$):"));
    const taxa = parseFloat(prompt("Informe a taxa de rendimento mensal (%):"));
    const meses = parseInt(prompt("Informe o período do investimento em meses:"));

    if (isNaN(inicial) || inicial < 0 || isNaN(aporte) || aporte < 0 || isNaN(taxa) || taxa < 0 || isNaN(meses) || meses <= 0) {
        alert("Dados inválidos! Verifique os valores informados e tente novamente.");
        return;
    }

    const saldoFinal = simularRendimento(inicial, aporte, taxa, meses);
    const totalInvestido = inicial + (aporte * meses);
    const rendimentoObtido = saldoFinal - totalInvestido;

    alert(
        "Resultado - Simulador de Investimentos\n\n" +
        `Total investido: R$ ${totalInvestido.toFixed(2)}\n` +
        `Rendimento obtido: R$ ${rendimentoObtido.toFixed(2)}\n` +
        `Saldo final: R$ ${saldoFinal.toFixed(2)}`
    );
}

function executarDivisorDespesas() {
    let totalDespesas = 0;
    let valorDespesa = 0;

    do {
        valorDespesa = parseFloat(prompt("Informe o valor da despesa (ou digite 0 para encerrar):"));

        if (isNaN(valorDespesa) || valorDespesa < 0) {
            alert("Valor inválido! Digite um número positivo ou 0 para encerrar.");
        } else if (valorDespesa > 0) {
            totalDespesas += valorDespesa;
        }
    } while (valorDespesa !== 0);

    if (totalDespesas === 0) {
        alert("Nenhuma despesa foi registrada.");
        return;
    }

    const qtdPessoas = parseInt(prompt("Informe a quantidade de pessoas que participarão da divisão:"));

    if (isNaN(qtdPessoas) || qtdPessoas <= 0) {
        alert("Quantidade de pessoas inválida! Deve ser maior que zero.");
        return;
    }

    const valorPorPessoa = totalDespesas / qtdPessoas;

    alert(
        "Resultado - Divisor de Despesas\n\n" +
        `Total das despesas: R$ ${totalDespesas.toFixed(2)}\n` +
        `Quantidade de pessoas: ${qtdPessoas}\n` +
        `Valor por pessoa: R$ ${valorPorPessoa.toFixed(2)}`
    );
}

function iniciarSistema() {
    const opcao = prompt(
        "CENTRAL DE UTILIDADES\n\n" +
        "Escolha uma ferramenta:\n" +
        "1 - Calculadora de Descontos\n" +
        "2 - Calculadora de Parcelas\n" +
        "3 - Simulador de Investimentos\n" +
        "4 - Divisor de Despesas\n" +
        "0 - Sair"
    );

    switch (opcao) {
        case "1":
            executarCalculadoraDescontos();
            break;
        case "2":
            executarCalculadoraParcelas();
            break;
        case "3":
            executarSimuladorInvestimentos();
            break;
        case "4":
            executarDivisorDespesas();
            break;
        case "0":
        case null:
            alert("Sistema encerrado.");
            break;
        default:
            alert("Opção inválida! Escolha um número de 0 a 4.");
            break;
    }
}
