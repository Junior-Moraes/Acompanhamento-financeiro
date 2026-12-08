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