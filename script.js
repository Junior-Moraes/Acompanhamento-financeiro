let saldoDisponivel = 0;
let dinheiroGuardado = 0;

const formDeposito = document.getElementById("form-deposito");

formDeposito.addEventListener("submit", function(event) {
    event.preventDefault();

    const descricao = document.getElementById("descricao-deposito").value;
    const valor = Number(document.getElementById("valor-deposito").value);
    const data = document.getElementById("data-deposito").value;

    saldoDisponivel += valor;

    // Atualizar saldo disponível
    document.getElementById("saldo-disponivel").textContent =
        saldoDisponivel.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

    // Atualizar saldo total
    document.getElementById("saldo-total").textContent =
        (saldoDisponivel + dinheiroGuardado).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

    // Adicionar depósito à tabela
    const listaMovimentacoes = document.getElementById("lista-movimentacoes");

    const linha = document.createElement("tr");

    linha.innerHTML = `
        <td>${data}</td>
        <td>${descricao}</td>
        <td>Depósito</td>
        <td class="positivo">
            ${valor.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })}
        </td>
    `;

    if (listaMovimentacoes.querySelector("td[colspan]")) {
        listaMovimentacoes.innerHTML = "";
    }

    listaMovimentacoes.appendChild(linha);

    console.log("Depósito cadastrado:", descricao, valor, data);

    formDeposito.reset();
});
const formDespesa = document.getElementById("form-despesa");

formDespesa.addEventListener("submit", function(event) {
    event.preventDefault();

    const descricao = document.getElementById("descricao-despesa").value;
    const valor = Number(document.getElementById("valor-despesa").value);
    const data = document.getElementById("data-despesa").value;

    saldoDisponivel -= valor;

    // Atualizar saldo disponível
    document.getElementById("saldo-disponivel").textContent =
        saldoDisponivel.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

    // Atualizar saldo total
    document.getElementById("saldo-total").textContent =
        (saldoDisponivel + dinheiroGuardado).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

    // Atualizar gastos do mês
    const gastosMes = document.getElementById("gastos-mes");
    const totalGastos = Number(gastosMes.dataset.total || 0) + valor;

    gastosMes.dataset.total = totalGastos;

    gastosMes.textContent = totalGastos.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    // Adicionar despesa à tabela
    const listaMovimentacoes = document.getElementById("lista-movimentacoes");

    const linha = document.createElement("tr");

    linha.innerHTML = `
        <td>${data}</td>
        <td>${descricao}</td>
        <td>Despesa</td>
        <td class="negativo">
            - ${valor.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })}
        </td>
    `;

    if (listaMovimentacoes.querySelector("td[colspan]")) {
        listaMovimentacoes.innerHTML = "";
    }

    listaMovimentacoes.appendChild(linha);

    console.log("Despesa cadastrada:", descricao, valor, data);

    formDespesa.reset();
});
const formTransferencia = document.getElementById("form-transferencia");

formTransferencia.addEventListener("submit", function(event) {
    event.preventDefault();

    const tipo = document.getElementById("tipo-transferencia").value;
    const valor = Number(document.getElementById("valor-transferencia").value);

    if (tipo === "deposito") {
        if (valor > saldoDisponivel) {
            alert("Saldo disponível insuficiente!");
            return;
        }

        saldoDisponivel -= valor;
        dinheiroGuardado += valor;

    } else if (tipo === "resgate") {
        if (valor > dinheiroGuardado) {
            alert("Dinheiro guardado insuficiente!");
            return;
        }

        dinheiroGuardado -= valor;
        saldoDisponivel += valor;
    }

    // Atualizar saldo disponível
    document.getElementById("saldo-disponivel").textContent =
        saldoDisponivel.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

    // Atualizar dinheiro guardado
    document.getElementById("dinheiro-guardado").textContent =
        dinheiroGuardado.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

    // Atualizar saldo total
    document.getElementById("saldo-total").textContent =
        (saldoDisponivel + dinheiroGuardado).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

    // Registrar movimentação
    const listaMovimentacoes = document.getElementById("lista-movimentacoes");

    const linha = document.createElement("tr");

    const descricao = tipo === "deposito"
        ? "Dinheiro guardado"
        : "Retirada da reserva";

    linha.innerHTML = `
        <td>${new Date().toLocaleDateString("pt-BR")}</td>
        <td>${descricao}</td>
        <td>Transferência</td>
        <td>
            ${valor.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })}
        </td>
    `;

    if (listaMovimentacoes.querySelector("td[colspan]")) {
        listaMovimentacoes.innerHTML = "";
    }

    listaMovimentacoes.appendChild(linha);

    formTransferencia.reset();
});