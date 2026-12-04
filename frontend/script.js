// ========================================
// CONFIGURAÇÃO DA API NESTJS
// ========================================

const API_BASE_URL = "http://localhost:3000";

const API_COMPROMISSOS = `${API_BASE_URL}/compromissos`;


// ========================================
// DADOS LOCAIS DE CLIENTES E SERVIÇOS
// ========================================

const dadosIniciais = {
    clientes: [
        {
            id: 1,
            nome: "Ana Souza",
            telefone: "(51) 99999-1111",
            email: "ana@email.com"
        },
        {
            id: 2,
            nome: "Beatriz Lima",
            telefone: "(51) 98888-2222",
            email: "beatriz@email.com"
        },
        {
            id: 3,
            nome: "Camila Alves",
            telefone: "(51) 97777-3333",
            email: "camila@email.com"
        }
    ],

    servicos: [
        {
            id: 1,
            nome: "Manicure",
            descricao: "Cuidados e esmaltação das unhas",
            duracao: 60,
            preco: 35
        },
        {
            id: 2,
            nome: "Escova",
            descricao: "Escova e finalização dos cabelos",
            duracao: 45,
            preco: 50
        },
        {
            id: 3,
            nome: "Design de sobrancelhas",
            descricao: "Modelagem de sobrancelhas",
            duracao: 30,
            preco: 30
        }
    ]
};


// ========================================
// LOCALSTORAGE
// ========================================

function lerDados(chave) {
    try {
        const salvo = localStorage.getItem(`glowBeauty_${chave}`);

        if (salvo) {
            return JSON.parse(salvo);
        }

        localStorage.setItem(
            `glowBeauty_${chave}`,
            JSON.stringify(dadosIniciais[chave])
        );

        return [...dadosIniciais[chave]];

    } catch (erro) {
        console.error("Erro ao carregar dados:", erro);
        return [...dadosIniciais[chave]];
    }
}

function salvarDados(chave, dados) {
    localStorage.setItem(
        `glowBeauty_${chave}`,
        JSON.stringify(dados)
    );
}

let clientes = lerDados("clientes");
let servicos = lerDados("servicos");

// Compromissos vêm da API, não do localStorage.
let compromissos = [];


// ========================================
// REQUISIÇÃO À API
// ========================================

async function requisicaoAPI(url, metodo = "GET", dados = null) {

    const configuracao = {
        method: metodo,
        headers: {
            "Accept": "application/json"
        }
    };

    if (dados !== null) {
        configuracao.headers["Content-Type"] = "application/json";
        configuracao.body = JSON.stringify(dados);
    }

    const resposta = await fetch(url, configuracao);

    if (resposta.status === 204) {
        return null;
    }

    const texto = await resposta.text();

    let resultado;

    try {
        resultado = texto ? JSON.parse(texto) : {};
    } catch (erro) {
        console.error("Resposta recebida da API:", texto);

        throw new Error(
            `A API não retornou JSON. Status: ${resposta.status}.`
        );
    }

    if (!resposta.ok) {
        throw new Error(
            resultado.message ||
            resultado.mensagem ||
            `Erro HTTP ${resposta.status}`
        );
    }

    return resultado;
}


// ========================================
// EXTRAIR LISTA DE COMPROMISSOS
// ========================================

function extrairLista(resultado) {

    if (Array.isArray(resultado)) {
        return resultado;
    }

    if (Array.isArray(resultado?.compromissos)) {
        return resultado.compromissos;
    }

    if (Array.isArray(resultado?.data)) {
        return resultado.data;
    }

    if (Array.isArray(resultado?.items)) {
        return resultado.items;
    }

    return [];
}


// ========================================
// CARREGAR COMPROMISSOS DA API
// ========================================

async function carregarCompromissos() {

    try {

        const resultado = await requisicaoAPI(API_COMPROMISSOS);

        compromissos = extrairLista(resultado);

        atualizarResumo();
        renderizarAgenda();
        renderizarResumoAgenda();

    } catch (erro) {

        console.error("Erro ao carregar compromissos:", erro);

        compromissos = [];

        atualizarResumo();

        const listaAgenda = document.getElementById("listaAgenda");
        const resumoAgenda = document.getElementById("resumoAgenda");

        if (listaAgenda) {
            listaAgenda.textContent =
                "Não foi possível carregar a agenda. Verifique a conexão com o servidor.";
        }

        if (resumoAgenda) {
            resumoAgenda.textContent =
                "Não foi possível carregar os compromissos.";
        }

        mostrarMensagemErro(erro.message);
    }
}


// ========================================
// MENSAGEM DE ERRO
// ========================================

function mostrarMensagemErro(texto) {

    const mensagem = document.getElementById("mensagem");

    if (mensagem) {
        mensagem.textContent = texto;
        mensagem.style.color = "#b00020";
    }

    console.error(texto);
}


// ========================================
// FORMATAR DATA E HORA
// ========================================

function formatarDataHora(valor) {

    if (!valor) {
        return "";
    }

    const data = new Date(valor);

    if (Number.isNaN(data.getTime())) {
        return valor;
    }

    return data.toLocaleString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}


// ========================================
// MARCAR PÁGINA ATUAL NO MENU
// ========================================

const paginaAtual = document.body.dataset.page;

document.querySelectorAll("[data-link]").forEach(link => {

    if (link.dataset.link === paginaAtual) {

        link.classList.add("ativo");

        link.setAttribute("aria-current", "page");
    }
});


// ========================================
// ATUALIZAR CARTÕES DA PÁGINA INICIAL
// ========================================

function atualizarResumo() {

    const totalClientes = document.getElementById("totalClientes");
    const totalServicos = document.getElementById("totalServicos");
    const totalAgendamentos = document.getElementById("totalAgendamentos");

    if (totalClientes) {
        totalClientes.textContent = clientes.length;
    }

    if (totalServicos) {
        totalServicos.textContent = servicos.length;
    }

    if (totalAgendamentos) {
        totalAgendamentos.textContent = compromissos.length;
    }
}


// ========================================
// CRIAR ITEM DA AGENDA
// ========================================

function criarItemCompromisso(compromisso) {

    const item = document.createElement("article");

    item.className = "item-compromisso";

    const horario = document.createElement("div");

    horario.className = "horario-compromisso";

    horario.textContent = formatarDataHora(
        compromisso.data_inicio
    );

    const detalhe = document.createElement("div");

    detalhe.className = "detalhe-compromisso";

    const titulo = document.createElement("strong");

    titulo.textContent = compromisso.titulo || "Compromisso";

    const descricao = document.createElement("span");

    descricao.textContent = compromisso.descricao || "Sem descrição";

    detalhe.append(titulo, descricao);

    const status = document.createElement("span");

    status.className = "status-compromisso";

    status.textContent = "Registrado";

    item.append(horario, detalhe, status);

    return item;
}


// ========================================
// PRÓXIMOS COMPROMISSOS NA TELA INICIAL
// ========================================

function renderizarResumoAgenda() {

    const area = document.getElementById("resumoAgenda");

    if (!area) {
        return;
    }

    area.replaceChildren();

    const proximos = [...compromissos]
        .sort((a, b) =>
            new Date(a.data_inicio) - new Date(b.data_inicio)
        )
        .slice(0, 3);

    if (proximos.length === 0) {

        const vazio = document.createElement("p");

        vazio.className = "estado-vazio";

        vazio.textContent = "Nenhum compromisso cadastrado.";

        area.appendChild(vazio);

        return;
    }

    proximos.forEach(compromisso => {

        area.appendChild(
            criarItemCompromisso(compromisso)
        );

    });
}


// ========================================
// EXIBIR AGENDA
// ========================================

function renderizarAgenda() {

    const area = document.getElementById("listaAgenda");

    if (!area) {
        return;
    }

    const campoBusca = document.getElementById("buscarCompromisso");
    const campoData = document.getElementById("filtroData");

    const busca = campoBusca
        ? campoBusca.value.toLowerCase()
        : "";

    const dataFiltro = campoData
        ? campoData.value
        : "";

    const filtrados = [...compromissos]
        .filter(compromisso => {

            const texto = (
                `${compromisso.titulo || ""} ` +
                `${compromisso.descricao || ""}`
            ).toLowerCase();

            const dataCompromisso =
                (compromisso.data_inicio || "").slice(0, 10);

            return texto.includes(busca) &&
                (!dataFiltro || dataCompromisso === dataFiltro);

        })
        .sort((a, b) =>
            new Date(a.data_inicio) - new Date(b.data_inicio)
        );

    area.replaceChildren();

    const contador = document.getElementById("contadorAgenda");

    if (contador) {
        contador.textContent =
            `${filtrados.length} compromisso(s)`;
    }

    if (filtrados.length === 0) {

        const vazio = document.createElement("p");

        vazio.className = "estado-vazio";

        vazio.textContent = "Nenhum compromisso encontrado.";

        area.appendChild(vazio);

        return;
    }

    filtrados.forEach(compromisso => {

        area.appendChild(
            criarItemCompromisso(compromisso)
        );

    });
}


// ========================================
// EXIBIR CLIENTES
// ========================================

function renderizarClientes(filtro = "") {

    const corpo = document.getElementById("tabelaClientes");

    if (!corpo) {
        return;
    }

    corpo.replaceChildren();

    const termo = filtro.toLowerCase();

    const filtrados = clientes.filter(cliente => {

        const dados = (
            `${cliente.nome} ` +
            `${cliente.telefone} ` +
            `${cliente.email || ""}`
        ).toLowerCase();

        return dados.includes(termo);
    });

    const contador = document.getElementById("contadorClientes");

    if (contador) {
        contador.textContent = `${clientes.length} cliente(s)`;
    }

    if (filtrados.length === 0) {

        const linha = corpo.insertRow();

        const celula = linha.insertCell();

        celula.colSpan = 4;
        celula.className = "estado-vazio";
        celula.textContent = "Nenhum cliente encontrado.";

        return;
    }

    filtrados.forEach(cliente => {

        const linha = corpo.insertRow();

        linha.insertCell().textContent = cliente.nome;
        linha.insertCell().textContent = cliente.telefone;
        linha.insertCell().textContent = cliente.email || "—";

        const acao = linha.insertCell();

        const excluir = document.createElement("button");

        excluir.type = "button";
        excluir.className = "acao-excluir";
        excluir.textContent = "Excluir";

        excluir.addEventListener("click", () => {

            const confirmar = confirm(
                "Deseja excluir este cliente?"
            );

            if (!confirmar) {
                return;
            }

            clientes = clientes.filter(
                item => item.id !== cliente.id
            );

            salvarDados("clientes", clientes);

            atualizarResumo();

            renderizarClientes(
                document.getElementById("buscarCliente")?.value || ""
            );

        });

        acao.appendChild(excluir);

    });
}


// ========================================
// EXIBIR SERVIÇOS
// ========================================

function renderizarServicos(filtro = "") {

    const corpo = document.getElementById("tabelaServicos");

    if (!corpo) {
        return;
    }

    corpo.replaceChildren();

    const termo = filtro.toLowerCase();

    const filtrados = servicos.filter(servico => {

        const dados = (
            `${servico.nome} ${servico.descricao || ""}`
        ).toLowerCase();

        return dados.includes(termo);
    });

    const contador = document.getElementById("contadorServicos");

    if (contador) {
        contador.textContent = `${servicos.length} serviço(s)`;
    }

    if (filtrados.length === 0) {

        const linha = corpo.insertRow();

        const celula = linha.insertCell();

        celula.colSpan = 4;
        celula.className = "estado-vazio";
        celula.textContent = "Nenhum serviço encontrado.";

        return;
    }

    filtrados.forEach(servico => {

        const linha = corpo.insertRow();

        linha.insertCell().textContent = servico.nome;

        linha.insertCell().textContent =
            `${servico.duracao} min`;

        linha.insertCell().textContent =
            Number(servico.preco).toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            });

        const acao = linha.insertCell();

        const excluir = document.createElement("button");

        excluir.type = "button";
        excluir.className = "acao-excluir";
        excluir.textContent = "Excluir";

        excluir.addEventListener("click", () => {

            const confirmar = confirm(
                "Deseja excluir este serviço?"
            );

            if (!confirmar) {
                return;
            }

            servicos = servicos.filter(
                item => item.id !== servico.id
            );

            salvarDados("servicos", servicos);

            atualizarResumo();

            renderizarServicos(
                document.getElementById("buscarServico")?.value || ""
            );

        });

        acao.appendChild(excluir);

    });
}


// ========================================
// CADASTRAR CLIENTE
// ========================================

const formCliente = document.getElementById("formCliente");

if (formCliente) {

    formCliente.addEventListener("submit", evento => {

        evento.preventDefault();

        const dados = new FormData(formCliente);

        const novoCliente = {

            id: Date.now(),

            nome: String(dados.get("nome")).trim(),

            telefone: String(dados.get("telefone")).trim(),

            email: String(dados.get("email")).trim()

        };

        if (!novoCliente.nome || !novoCliente.telefone) {
            return;
        }

        clientes.push(novoCliente);

        salvarDados("clientes", clientes);

        atualizarResumo();

        renderizarClientes(
            document.getElementById("buscarCliente")?.value || ""
        );

        formCliente.reset();

        const mensagem = document.getElementById("mensagemCliente");

        mensagem.textContent = "Cliente cadastrado com sucesso!";

        mensagem.style.color = "#267a42";

    });

}


// ========================================
// CADASTRAR SERVIÇO
// ========================================

const formServico = document.getElementById("formServico");

if (formServico) {

    formServico.addEventListener("submit", evento => {

        evento.preventDefault();

        const dados = new FormData(formServico);

        const novoServico = {

            id: Date.now(),

            nome: String(dados.get("nome")).trim(),

            descricao: String(dados.get("descricao")).trim(),

            duracao: Number(dados.get("duracao")),

            preco: Number(dados.get("preco"))

        };

        if (
            !novoServico.nome ||
            novoServico.duracao <= 0 ||
            novoServico.preco < 0
        ) {
            return;
        }

        servicos.push(novoServico);

        salvarDados("servicos", servicos);

        atualizarResumo();

        renderizarServicos(
            document.getElementById("buscarServico")?.value || ""
        );

        formServico.reset();

        const mensagem = document.getElementById("mensagemServico");

        mensagem.textContent = "Serviço cadastrado com sucesso!";

        mensagem.style.color = "#267a42";

    });

}


// ========================================
// PESQUISAS E FILTROS
// ========================================

document.getElementById("buscarCliente")?.addEventListener(
    "input",
    evento => renderizarClientes(evento.target.value)
);

document.getElementById("buscarServico")?.addEventListener(
    "input",
    evento => renderizarServicos(evento.target.value)
);

document.getElementById("buscarCompromisso")?.addEventListener(
    "input",
    renderizarAgenda
);

document.getElementById("filtroData")?.addEventListener(
    "change",
    renderizarAgenda
);

document.getElementById("limparFiltroAgenda")?.addEventListener(
    "click",
    () => {

        document.getElementById("buscarCompromisso").value = "";

        document.getElementById("filtroData").value = "";

        renderizarAgenda();

    }
);


// ========================================
// INICIAR SISTEMA
// ========================================

atualizarResumo();

renderizarClientes();

renderizarServicos();

carregarCompromissos();