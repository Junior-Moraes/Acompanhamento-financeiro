
// DADOS DO SISTEMA
let dados = JSON.parse(localStorage.getItem("controleFinanceiro")) || {
    saldoDisponivel: 0,
    dinheiroGuardado: 0,
    movimentacoes: []
};

// ELEMENTOS DOS FORMULÁRIOS
const formDeposito = document.getElementById("form-deposito");
const formDespesa = document.getElementById("form-despesa");
const formTransferencia = document.getElementById("form-transferencia");

// FORMATAÇÃO DE VALORES
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// SALVAR DADOS
function salvarDados() {
    localStorage.setItem("controleFinanceiro", JSON.stringify(dados));
}

// ATUALIZAR DASHBOARD
function atualizarDashboard() {
    const saldoTotal = dados.saldoDisponivel + dados.dinheiroGuardado;

    document.getElementById("saldo-total").textContent =
        formatarMoeda(saldoTotal);

    document.getElementById("saldo-disponivel").textContent =
        formatarMoeda(dados.saldoDisponivel);

    document.getElementById("dinheiro-guardado").textContent =
        formatarMoeda(dados.dinheiroGuardado);

  const hoje = new Date();
const mesAtual = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}`;

    const gastosMes = dados.movimentacoes
        .filter(m => m.tipo === "Despesa" && m.data.slice(0, 7) === mesAtual)
        .reduce((total, m) => total + m.valor, 0);

    document.getElementById("gastos-mes").textContent =
        formatarMoeda(gastosMes);
}

// ATUALIZAR HISTÓRICO
function atualizarHistorico() {
    const lista = document.getElementById("lista-movimentacoes");

    lista.innerHTML = "";

    if (dados.movimentacoes.length === 0) {
        lista.innerHTML = '<tr><td colspan="4">Nenhuma movimentação cadastrada.</td></tr>';
        return;
    }

    [...dados.movimentacoes]
    .reverse()
    .forEach(movimento => {
        
        const linha = document.createElement("tr");

        const data = movimento.data.split("-").reverse().join("/");

        const celulas = [
            data,
            movimento.descricao,
            movimento.tipo
        ];

        celulas.forEach(conteudo => {
            const celula = document.createElement("td");
            celula.textContent = conteudo;
            linha.appendChild(celula);
        });

        const valor = document.createElement("td");

        valor.textContent =
            (movimento.tipo === "Despesa" ? "- " : "") +
            formatarMoeda(movimento.valor);

            if (movimento.tipo === "Depósito") {
    valor.classList.add("positivo");
} else if (movimento.tipo === "Despesa") {
    valor.classList.add("negativo");
} else {
    valor.style.color = "#aaaaaa";
}

        linha.appendChild(valor);
        lista.appendChild(linha);
    });
}

// ATUALIZAR SISTEMA
function atualizarSistema() {
    atualizarDashboard();
    atualizarHistorico();
    salvarDados();
}

// CADASTRAR DEPÓSITO
formDeposito.addEventListener("submit", function(event) {
    event.preventDefault();

    const descricao = document.getElementById("descricao-deposito").value;
    const valor = Number(document.getElementById("valor-deposito").value);
    const data = document.getElementById("data-deposito").value;

    if (valor <= 0 || !Number.isFinite(valor)) return;

    dados.saldoDisponivel += valor;

    dados.movimentacoes.push({
        descricao: descricao,
        valor: valor,
        data: data,
        tipo: "Depósito"
    });

    atualizarSistema();
    formDeposito.reset();
});

// CADASTRAR DESPESA
formDespesa.addEventListener("submit", function(event) {
    event.preventDefault();

    const descricao = document.getElementById("descricao-despesa").value;
    const valor = Number(document.getElementById("valor-despesa").value);
    const data = document.getElementById("data-despesa").value;

    if (valor <= 0 || !Number.isFinite(valor)) return;

    dados.saldoDisponivel -= valor;

    dados.movimentacoes.push({
        descricao: descricao,
        valor: valor,
        data: data,
        tipo: "Despesa"
    });

    atualizarSistema();
    formDespesa.reset();
});

// DINHEIRO GUARDADO
formTransferencia.addEventListener("submit", function(event) {
    event.preventDefault();

    const tipo = document.getElementById("tipo-transferencia").value;
    const valor = Number(document.getElementById("valor-transferencia").value);

    if (valor <= 0 || !Number.isFinite(valor)) return;

    if (tipo === "deposito") {
        if (valor > dados.saldoDisponivel) {
            alert("Saldo disponível insuficiente!");
            return;
        }

        dados.saldoDisponivel -= valor;
        dados.dinheiroGuardado += valor;

    } else if (tipo === "resgate") {
        if (valor > dados.dinheiroGuardado) {
            alert("Dinheiro guardado insuficiente!");
            return;
        }

        dados.dinheiroGuardado -= valor;
        dados.saldoDisponivel += valor;
    }

    dados.movimentacoes.push({
        descricao: tipo === "deposito"
            ? "Dinheiro guardado"
            : "Retirada da reserva",
        valor: valor,
       data: new Date().toLocaleDateString("sv-SE"),
        tipo: "Transferência"
    });

    atualizarSistema();
    formTransferencia.reset();
});

// CARREGAR DADOS AO ABRIR A PÁGINA
atualizarDashboard();
atualizarHistorico();
// RESTAURAR DADOS
const btnRestaurar = document.getElementById("btn-restaurar");

btnRestaurar.addEventListener("click", function() {

    const confirmacao = confirm(
        "Tem certeza que deseja restaurar os dados? Todos os saldos e movimentações serão apagados."
    );

    if (!confirmacao) return;

    dados = {
        saldoDisponivel: 0,
        dinheiroGuardado: 0,
        movimentacoes: []
    };

    atualizarSistema();

    alert("Dados restaurados com sucesso!");
});