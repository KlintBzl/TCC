// ========================================
// GLOW BEAUTY - INTEGRAÇÃO COM A API NESTJS
// ========================================

// Para testar localmente, mantenha http://localhost:3000.
// Quando publicar o backend, substitua pela URL pública da API.
const API_BASE_URL = "https://glow-beauty-api-cnp6.onrender.com";

const API = {
    clientes: `${API_BASE_URL}/clientes`,
    servicos: `${API_BASE_URL}/servicos`,
    agendamentos: `${API_BASE_URL}/agendamentos`,
};

let clientes = [];
let servicos = [];
let agendamentos = [];

let clienteEmEdicao = null;
let servicoEmEdicao = null;

// ========================================
// FUNÇÕES GERAIS
// ========================================

function extrairMensagemErro(resultado) {
    if (!resultado) return "O servidor retornou um erro.";

    if (Array.isArray(resultado.message)) {
        return resultado.message.join(" ");
    }

    if (typeof resultado.message === "string") {
        return resultado.message;
    }

    if (typeof resultado.mensagem === "string") {
        return resultado.mensagem;
    }

    if (resultado.erros?.fieldErrors) {
        return Object.values(resultado.erros.fieldErrors)
            .flat()
            .join(" ");
    }

    if (resultado.erros?.formErrors?.length) {
        return resultado.erros.formErrors.join(" ");
    }

    return "Não foi possível concluir a operação.";
}

async function requisicaoAPI(url, metodo = "GET", dados = null) {
    const configuracao = {
        method: metodo,
        headers: {
            Accept: "application/json",
        },
    };

    if (dados !== null) {
        configuracao.headers["Content-Type"] = "application/json";
        configuracao.body = JSON.stringify(dados);
    }

    let resposta;

    try {
        resposta = await fetch(url, configuracao);
    } catch (erro) {
        throw new Error(
            "Não foi possível conectar à API. Verifique se o backend está ligado e se o endereço da API está correto."
        );
    }

    if (resposta.status === 204) {
        return null;
    }

    const texto = await resposta.text();
    let resultado = null;

    if (texto) {
        try {
            resultado = JSON.parse(texto);
        } catch (erro) {
            if (!resposta.ok) {
                throw new Error(`Erro HTTP ${resposta.status}: ${texto}`);
            }

            throw new Error("A API respondeu em um formato que não é JSON.");
        }
    }

    if (!resposta.ok) {
        throw new Error(
            extrairMensagemErro(resultado) || `Erro HTTP ${resposta.status}.`
        );
    }

    return resultado;
}

function extrairLista(resultado, propriedades = []) {
    if (Array.isArray(resultado)) return resultado;

    for (const propriedade of propriedades) {
        if (Array.isArray(resultado?.[propriedade])) {
            return resultado[propriedade];
        }
    }

    if (Array.isArray(resultado?.data)) return resultado.data;
    if (Array.isArray(resultado?.items)) return resultado.items;

    return [];
}

function mostrarMensagem(elementoId, texto, tipo = "sucesso") {
    const elemento = document.getElementById(elementoId);

    if (!elemento) return;

    elemento.textContent = texto;
    elemento.style.color = tipo === "erro" ? "#b00020" : "#267a42";
}

function limparMensagem(elementoId) {
    const elemento = document.getElementById(elementoId);

    if (elemento) elemento.textContent = "";
}

function criarBotao(texto, classe, acao) {
    const botao = document.createElement("button");

    botao.type = "button";
    botao.className = classe;
    botao.textContent = texto;

    botao.addEventListener("click", acao);

    return botao;
}

function configurarBotaoCancelar(formulario, id, acao) {
    let botao = document.getElementById(id);

    if (!botao) {
        botao = document.createElement("button");
        botao.id = id;
        botao.type = "button";
        botao.className = "botao-secundario";
        botao.textContent = "Cancelar edição";
        botao.hidden = true;

        formulario.appendChild(botao);
    }

    botao.addEventListener("click", acao);

    return botao;
}

function formatarDataHora(valor) {
    if (!valor) return "Data não informada";

    const data = new Date(valor);

    if (Number.isNaN(data.getTime())) return String(valor);

    return data.toLocaleString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

function dataLocalISO(valor) {
    if (!valor) return "";

    const data = new Date(valor);

    if (Number.isNaN(data.getTime())) return "";

    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, "0");
    const dia = String(data.getDate()).padStart(2, "0");

    return `${ano}-${mes}-${dia}`;
}

function formatarMoeda(valor) {
    const numero = Number(valor);

    if (!Number.isFinite(numero)) return "R$ 0,00";

    return numero.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}

function traduzirStatus(status) {
    const nomes = {
        agendado: "Agendado",
        pendente: "Pendente",
        confirmado: "Confirmado",
        cancelado: "Cancelado",
        concluido: "Concluído",
    };

    return nomes[status] || status || "Sem status";
}

// ========================================
// MENU ATIVO
// ========================================

const paginaAtual = document.body.dataset.page;

document.querySelectorAll("[data-link]").forEach(link => {
    if (link.dataset.link === paginaAtual) {
        link.classList.add("ativo");
        link.setAttribute("aria-current", "page");
    }
});

// ========================================
// CARREGAR DADOS DO BACKEND
// ========================================

async function carregarClientes() {
    try {
        const resultado = await requisicaoAPI(API.clientes);

        clientes = extrairLista(resultado, ["clientes"]);
        preencherClientesAgenda();

        renderizarClientes(
            document.getElementById("buscarCliente")?.value || ""
        );

        atualizarResumo();

    } catch (erro) {
        console.error("Erro ao carregar clientes:", erro);

        const corpo = document.getElementById("tabelaClientes");

        if (corpo) {
            corpo.replaceChildren();

            const linha = corpo.insertRow();
            const celula = linha.insertCell();

            celula.colSpan = 4;
            celula.className = "estado-vazio";
            celula.textContent = erro.message;
        }

        mostrarMensagem("mensagemCliente", erro.message, "erro");

        throw erro;
    }
}

async function carregarServicos() {
    try {
        const resultado = await requisicaoAPI(API.servicos);

        servicos = extrairLista(resultado, ["servicos"]);

        preencherServicosAgenda();

        renderizarServicos(
            document.getElementById("buscarServico")?.value || ""
        );

        atualizarResumo();

    } catch (erro) {
        console.error("Erro ao carregar serviços:", erro);

        const corpo = document.getElementById("tabelaServicos");

        if (corpo) {
            corpo.replaceChildren();

            const linha = corpo.insertRow();
            const celula = linha.insertCell();

            celula.colSpan = 4;
            celula.className = "estado-vazio";
            celula.textContent = erro.message;
        }

        mostrarMensagem("mensagemServico", erro.message, "erro");

        throw erro;
    }
}

async function carregarAgendamentos() {
    try {
        const resultado = await requisicaoAPI(API.agendamentos);

        agendamentos = extrairLista(resultado, ["agendamentos"]);

        renderizarAgenda();
        renderizarResumoAgenda();
        atualizarResumo();

    } catch (erro) {
        console.error("Erro ao carregar agendamentos:", erro);

        const listaAgenda = document.getElementById("listaAgenda");
        const resumoAgenda = document.getElementById("resumoAgenda");

        if (listaAgenda) {
            listaAgenda.textContent =
                `Não foi possível carregar a agenda: ${erro.message}`;
        }

        if (resumoAgenda) {
            resumoAgenda.textContent =
                "Não foi possível carregar os agendamentos.";
        }

        atualizarResumo();

        throw erro;
    }
}

// ========================================
// RESUMO DA PÁGINA INICIAL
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
        totalAgendamentos.textContent = agendamentos.length;
    }
}

// ========================================
// CLIENTES - LISTAR E PESQUISAR
// ========================================

function renderizarClientes(filtro = "") {
    const corpo = document.getElementById("tabelaClientes");

    if (!corpo) return;

    corpo.replaceChildren();

    const termo = filtro.trim().toLowerCase();

    const filtrados = clientes.filter(cliente => {
        const dados = `
            ${cliente.nome || ""}
            ${cliente.telefone || ""}
            ${cliente.email || ""}
        `.toLowerCase();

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

        celula.textContent = termo
            ? "Nenhum cliente encontrado."
            : "Nenhum cliente cadastrado.";

        return;
    }

    filtrados.forEach(cliente => {
        const linha = corpo.insertRow();

        linha.insertCell().textContent = cliente.nome || "";
        linha.insertCell().textContent = cliente.telefone || "";
        linha.insertCell().textContent = cliente.email || "—";

        const acoes = linha.insertCell();

        acoes.append(
            criarBotao("Editar", "acao-excluir", () => {
                iniciarEdicaoCliente(cliente);
            }),
            document.createTextNode(" "),
            criarBotao("Excluir", "acao-excluir", () => {
                excluirCliente(cliente);
            })
        );
    });
}

// ========================================
// CLIENTES - EDITAR
// ========================================

function iniciarEdicaoCliente(cliente) {
    const formulario = document.getElementById("formCliente");

    if (!formulario) return;

    clienteEmEdicao = cliente.id;

    document.getElementById("nomeCliente").value = cliente.nome || "";
    document.getElementById("telefoneCliente").value = cliente.telefone || "";
    document.getElementById("emailCliente").value = cliente.email || "";

    formulario.querySelector('button[type="submit"]').textContent =
        "Atualizar cliente";

    document.getElementById("cancelarEdicaoCliente").hidden = false;

    mostrarMensagem(
        "mensagemCliente",
        `Editando: ${cliente.nome}`,
        "sucesso"
    );

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function cancelarEdicaoCliente() {
    clienteEmEdicao = null;

    document.getElementById("formCliente")?.reset();

    const formulario = document.getElementById("formCliente");

    formulario?.querySelector('button[type="submit"]')?.replaceChildren(
        document.createTextNode("Salvar cliente")
    );

    const botaoCancelar = document.getElementById("cancelarEdicaoCliente");

    if (botaoCancelar) {
        botaoCancelar.hidden = true;
    }

    limparMensagem("mensagemCliente");
}

// ========================================
// CLIENTES - EXCLUIR
// ========================================

async function excluirCliente(cliente) {
    const confirmar = confirm(
        `Deseja excluir o cliente ${cliente.nome}?`
    );

    if (!confirmar) return;

    try {
        await requisicaoAPI(
            `${API.clientes}/${cliente.id}`,
            "DELETE"
        );

        mostrarMensagem(
            "mensagemCliente",
            "Cliente excluído com sucesso."
        );

        if (clienteEmEdicao === cliente.id) {
            cancelarEdicaoCliente();
        }

        await carregarClientes();

    } catch (erro) {
        mostrarMensagem(
            "mensagemCliente",
            erro.message,
            "erro"
        );
    }
}

// ========================================
// CLIENTES - CADASTRAR E ATUALIZAR
// ========================================

const formCliente = document.getElementById("formCliente");

if (formCliente) {
    configurarBotaoCancelar(
        formCliente,
        "cancelarEdicaoCliente",
        cancelarEdicaoCliente
    );

    formCliente.addEventListener("submit", async evento => {
        evento.preventDefault();

        limparMensagem("mensagemCliente");

        const dados = new FormData(formCliente);

        const nome = String(dados.get("nome") || "").trim();
        const telefone = String(dados.get("telefone") || "").trim();
        const emailDigitado = String(dados.get("email") || "").trim();

        if (!nome || !telefone) {
            mostrarMensagem(
                "mensagemCliente",
                "Nome e telefone são obrigatórios.",
                "erro"
            );

            return;
        }

        const payload = {
            nome,
            telefone,
            email: emailDigitado || null,
        };

        const botaoSalvar = formCliente.querySelector(
            'button[type="submit"]'
        );

        botaoSalvar.disabled = true;

        try {
            if (clienteEmEdicao !== null) {
                await requisicaoAPI(
                    `${API.clientes}/${clienteEmEdicao}`,
                    "PUT",
                    payload
                );

                mostrarMensagem(
                    "mensagemCliente",
                    "Cliente atualizado com sucesso."
                );

            } else {
                await requisicaoAPI(
                    API.clientes,
                    "POST",
                    payload
                );

                mostrarMensagem(
                    "mensagemCliente",
                    "Cliente cadastrado com sucesso."
                );
            }

            clienteEmEdicao = null;

            formCliente.reset();

            botaoSalvar.textContent = "Salvar cliente";

            document.getElementById(
                "cancelarEdicaoCliente"
            ).hidden = true;

            await carregarClientes();

        } catch (erro) {
            mostrarMensagem(
                "mensagemCliente",
                erro.message,
                "erro"
            );

        } finally {
            botaoSalvar.disabled = false;
        }
    });
}

// ========================================
// SERVIÇOS - LISTAR E PESQUISAR
// ========================================

function renderizarServicos(filtro = "") {
    const corpo = document.getElementById("tabelaServicos");

    if (!corpo) return;

    corpo.replaceChildren();

    const termo = filtro.trim().toLowerCase();

    const filtrados = servicos.filter(servico => {
        const dados = `
            ${servico.nome || ""}
            ${servico.descricao || ""}
        `.toLowerCase();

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

        celula.textContent = termo
            ? "Nenhum serviço encontrado."
            : "Nenhum serviço cadastrado.";

        return;
    }

    filtrados.forEach(servico => {
        const linha = corpo.insertRow();

        const celulaNome = linha.insertCell();

        celulaNome.textContent = servico.nome || "";

        if (servico.ativo === false) {
            const inativo = document.createElement("small");

            inativo.textContent = " (inativo)";

            celulaNome.appendChild(inativo);
        }

        linha.insertCell().textContent =
            `${servico.duracao_minutos ?? "—"} min`;

        linha.insertCell().textContent =
            formatarMoeda(servico.preco);

        const acoes = linha.insertCell();

        acoes.append(
            criarBotao("Editar", "acao-excluir", () => {
                iniciarEdicaoServico(servico);
            }),
            document.createTextNode(" "),
            criarBotao("Excluir", "acao-excluir", () => {
                excluirServico(servico);
            })
        );
    });
}

// ========================================
// SERVIÇOS - EDITAR
// ========================================

function iniciarEdicaoServico(servico) {
    const formulario = document.getElementById("formServico");

    if (!formulario) return;

    servicoEmEdicao = servico.id;

    document.getElementById("nomeServico").value = servico.nome || "";

    document.getElementById("descricaoServico").value =
        servico.descricao || "";

    document.getElementById("duracaoServico").value =
        servico.duracao_minutos ?? "";

    document.getElementById("precoServico").value =
        servico.preco ?? "";

    formulario.querySelector('button[type="submit"]').textContent =
        "Atualizar serviço";

    document.getElementById("cancelarEdicaoServico").hidden = false;

    mostrarMensagem(
        "mensagemServico",
        `Editando: ${servico.nome}`,
        "sucesso"
    );

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function cancelarEdicaoServico() {
    servicoEmEdicao = null;

    document.getElementById("formServico")?.reset();

    const formulario = document.getElementById("formServico");

    formulario?.querySelector('button[type="submit"]')?.replaceChildren(
        document.createTextNode("Salvar serviço")
    );

    const botaoCancelar = document.getElementById("cancelarEdicaoServico");

    if (botaoCancelar) {
        botaoCancelar.hidden = true;
    }

    limparMensagem("mensagemServico");
}

// ========================================
// SERVIÇOS - EXCLUIR
// ========================================

async function excluirServico(servico) {
    const confirmar = confirm(
        `Deseja excluir o serviço ${servico.nome}?`
    );

    if (!confirmar) return;

    try {
        await requisicaoAPI(
            `${API.servicos}/${servico.id}`,
            "DELETE"
        );

        mostrarMensagem(
            "mensagemServico",
            "Serviço excluído com sucesso."
        );

        if (servicoEmEdicao === servico.id) {
            cancelarEdicaoServico();
        }

        await carregarServicos();

    } catch (erro) {
        mostrarMensagem(
            "mensagemServico",
            erro.message,
            "erro"
        );
    }
}

// ========================================
// SERVIÇOS - CADASTRAR E ATUALIZAR
// ========================================

const formServico = document.getElementById("formServico");

if (formServico) {
    configurarBotaoCancelar(
        formServico,
        "cancelarEdicaoServico",
        cancelarEdicaoServico
    );

    formServico.addEventListener("submit", async evento => {
        evento.preventDefault();

        limparMensagem("mensagemServico");

        const dados = new FormData(formServico);

        const nome = String(dados.get("nome") || "").trim();

        const descricaoDigitada =
            String(dados.get("descricao") || "").trim();

        const duracaoMinutos = Number(dados.get("duracao"));

        const preco = Number(dados.get("preco"));

        if (!nome) {
            mostrarMensagem(
                "mensagemServico",
                "O nome do serviço é obrigatório.",
                "erro"
            );

            return;
        }

        if (
            !Number.isInteger(duracaoMinutos) ||
            duracaoMinutos <= 0
        ) {
            mostrarMensagem(
                "mensagemServico",
                "A duração deve ser um número inteiro maior que zero.",
                "erro"
            );

            return;
        }

        if (!Number.isFinite(preco) || preco <= 0) {
            mostrarMensagem(
                "mensagemServico",
                "O preço deve ser maior que zero.",
                "erro"
            );

            return;
        }

        const servicoAtual = servicos.find(
            item => item.id === servicoEmEdicao
        );

        const payload = {
            nome,
            descricao: descricaoDigitada || null,
            preco: preco.toFixed(2),
            duracao_minutos: duracaoMinutos,

            // Ao editar, mantém o estado atual.
            // No cadastro, começa ativo.
            ativo: servicoAtual ? servicoAtual.ativo : true,
        };

        const botaoSalvar = formServico.querySelector(
            'button[type="submit"]'
        );

        botaoSalvar.disabled = true;

        try {
            if (servicoEmEdicao !== null) {
                await requisicaoAPI(
                    `${API.servicos}/${servicoEmEdicao}`,
                    "PUT",
                    payload
                );

                mostrarMensagem(
                    "mensagemServico",
                    "Serviço atualizado com sucesso."
                );

            } else {
                await requisicaoAPI(
                    API.servicos,
                    "POST",
                    payload
                );

                mostrarMensagem(
                    "mensagemServico",
                    "Serviço cadastrado com sucesso."
                );
            }

            servicoEmEdicao = null;

            formServico.reset();

            botaoSalvar.textContent = "Salvar serviço";

            document.getElementById(
                "cancelarEdicaoServico"
            ).hidden = true;

            await carregarServicos();

        } catch (erro) {
            mostrarMensagem(
                "mensagemServico",
                erro.message,
                "erro"
            );

        } finally {
            botaoSalvar.disabled = false;
        }
    });
}

// ========================================
// AGENDA - SOMENTE CONSULTA
// ========================================

function nomeDoCliente(agendamento) {
    return agendamento.cliente?.nome ||
        `Cliente #${agendamento.cliente?.id ?? "?"}`;
}

function nomeDoServico(agendamento) {
    return agendamento.servico?.nome ||
        `Serviço #${agendamento.servico?.id ?? "?"}`;
}

// ========================================
// EXCLUIR AGENDAMENTO
// ========================================

async function excluirAgendamento(agendamento) {
    const confirmar = confirm(
        `Deseja realmente excluir o agendamento de ${nomeDoCliente(agendamento)} para ${nomeDoServico(agendamento)}?`
    );

    if (!confirmar) return;

    try {
        await requisicaoAPI(
            `${API.agendamentos}/${agendamento.id}`,
            "DELETE"
        );

        await carregarAgendamentos();

        mostrarMensagem(
            "mensagemCompromisso",
            "Agendamento excluído com sucesso!"
        );

    } catch (erro) {
        mostrarMensagem(
            "mensagemCompromisso",
            erro.message,
            "erro"
        );
    }
}

function criarItemAgendamento(agendamento) {
    const item = document.createElement("article");
    item.className = "item-compromisso";

    // Data e horário
    const horario = document.createElement("div");
    horario.className = "horario-compromisso";
    horario.textContent = formatarDataHora(
        agendamento.data_hora_inicio
    );

    // Informações do cliente e serviço
    const detalhe = document.createElement("div");
    detalhe.className = "detalhe-compromisso";

    const titulo = document.createElement("strong");
    titulo.textContent = nomeDoCliente(agendamento);

    const descricao = document.createElement("span");
    descricao.textContent =
        `${nomeDoServico(agendamento)} · até ${formatarDataHora(agendamento.data_hora_fim)}`;

    detalhe.append(titulo, descricao);

   if (agendamento.observacoes) {
    const observacoes = document.createElement("span");

    observacoes.className = "observacoes-compromisso";
    observacoes.textContent =
        ` Observações: ${agendamento.observacoes}`;

    detalhe.appendChild(observacoes);
}
    // Área de status e alteração
    const controles = document.createElement("div");
    controles.className = "acoes-status";

    const statusAtual = document.createElement("span");
    statusAtual.className = "status-compromisso";
    statusAtual.textContent = traduzirStatus(agendamento.status);

    const selecionarStatus = document.createElement("select");
    selecionarStatus.className = "select-status";
    selecionarStatus.setAttribute(
        "aria-label",
        `Novo status para ${nomeDoCliente(agendamento)}`
    );

    const opcoes = [
        { valor: "agendado", texto: "Agendado" },
        { valor: "pendente", texto: "Pendente" },
        { valor: "confirmado", texto: "Confirmado" },
        { valor: "cancelado", texto: "Cancelado" },
        { valor: "concluido", texto: "Concluído" }
    ];

    opcoes.forEach(opcao => {
        const option = document.createElement("option");
        option.value = opcao.valor;
        option.textContent = opcao.texto;
        selecionarStatus.appendChild(option);
    });

    selecionarStatus.value = opcoes.some(
        opcao => opcao.valor === agendamento.status
    ) ? agendamento.status : "pendente";

    // Botão para salvar alteração
    const botaoAlterar = document.createElement("button");
    botaoAlterar.type = "button";
    botaoAlterar.className = "botao-alterar-status";
    botaoAlterar.textContent = "Alterar status";

    botaoAlterar.addEventListener("click", async () => {
        const novoStatus = selecionarStatus.value;

        if (novoStatus === agendamento.status) {
            mostrarMensagem(
                "mensagemCompromisso",
                "Selecione um status diferente do atual.",
                "erro"
            );
            return;
        }

        botaoAlterar.disabled = true;
        selecionarStatus.disabled = true;
        botaoAlterar.textContent = "Salvando...";

        try {
            await requisicaoAPI(
                `${API.agendamentos}/${agendamento.id}`,
                "PUT",
                {
                    status: novoStatus
                }
            );

            await carregarAgendamentos();

            mostrarMensagem(
                "mensagemCompromisso",
                "Status do agendamento atualizado com sucesso!"
            );

        } catch (erro) {
            mostrarMensagem(
                "mensagemCompromisso",
                erro.message,
                "erro"
            );

        } finally {
            botaoAlterar.disabled = false;
            selecionarStatus.disabled = false;
            botaoAlterar.textContent = "Alterar status";
        }
    });

    // Botão para excluir agendamento
if (document.body.dataset.page === "agenda") {
    const botaoExcluir = document.createElement("button");

    botaoExcluir.type = "button";
    botaoExcluir.className = "botao-excluir-agendamento";
    botaoExcluir.textContent = "Excluir";

    botaoExcluir.addEventListener("click", () => {
        excluirAgendamento(agendamento);
    });

    controles.appendChild(botaoExcluir);
}

controles.append(
    statusAtual,
    selecionarStatus,
    botaoAlterar
);

item.append(horario, detalhe, controles);

    return item;
}


// ========================================
// AGENDA - LISTAR E FILTRAR
// ========================================

function renderizarAgenda() {
    const area = document.getElementById("listaAgenda");

    if (!area) return;

    const busca = (
        document.getElementById("buscarCompromisso")?.value || ""
    ).trim().toLowerCase();

    const dataFiltro =
        document.getElementById("filtroData")?.value || "";

    const filtrados = [...agendamentos]
        .filter(agendamento => {
            const texto = [
                nomeDoCliente(agendamento),
                nomeDoServico(agendamento),
                agendamento.status || "",
                agendamento.observacoes || "",
            ].join(" ").toLowerCase();

            const dataAgendamento = dataLocalISO(
                agendamento.data_hora_inicio
            );

            return texto.includes(busca) &&
                (!dataFiltro || dataAgendamento === dataFiltro);
        })
        .sort((a, b) =>
            new Date(a.data_hora_inicio) -
            new Date(b.data_hora_inicio)
        );

    area.replaceChildren();

    const contador = document.getElementById("contadorAgenda");

    if (contador) {
        contador.textContent = `${filtrados.length} compromisso(s)`;
    }

    if (filtrados.length === 0) {
        const vazio = document.createElement("p");

        vazio.className = "estado-vazio";
        vazio.textContent = "Nenhum agendamento encontrado.";

        area.appendChild(vazio);

        return;
    }

    filtrados.forEach(agendamento => {
        area.appendChild(
            criarItemAgendamento(agendamento)
        );
    });
}

// ========================================
// INÍCIO - PRÓXIMOS AGENDAMENTOS
// ========================================

function renderizarResumoAgenda() {
    const area = document.getElementById("resumoAgenda");

    if (!area) return;

    area.replaceChildren();

    const agora = new Date();

    const proximos = [...agendamentos]
        .filter(item =>
            item.status !== "cancelado" &&
            new Date(item.data_hora_inicio).getTime() >= agora.getTime()
        )
        .sort((a, b) =>
            new Date(a.data_hora_inicio) -
            new Date(b.data_hora_inicio)
        )
        .slice(0, 3);

    if (proximos.length === 0) {
        const vazio = document.createElement("p");

        vazio.className = "estado-vazio";
        vazio.textContent = "Nenhum próximo agendamento.";

        area.appendChild(vazio);

        return;
    }

    proximos.forEach(agendamento => {
        area.appendChild(
            criarItemAgendamento(agendamento)
        );
    });
}

// ========================================
// PESQUISAS E FILTROS
// ========================================

document.getElementById("buscarCliente")?.addEventListener(
    "input",
    evento => {
        renderizarClientes(evento.target.value);
    }
);

document.getElementById("buscarServico")?.addEventListener(
    "input",
    evento => {
        renderizarServicos(evento.target.value);
    }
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
        const busca = document.getElementById("buscarCompromisso");
        const data = document.getElementById("filtroData");

        if (busca) busca.value = "";
        if (data) data.value = "";

        renderizarAgenda();
    }
);


 // ========================================
 // PREENCHER CLIENTES NA AGENDA
 // ========================================

function preencherClientesAgenda() {
    const select = document.getElementById("clienteCompromisso");

    if (!select) return;

    const valorAtual = select.value;

    select.replaceChildren();

    const inicial = document.createElement("option");
    inicial.value = "";
    inicial.textContent = "Selecione um cliente";
    select.appendChild(inicial);

    if (clientes.length === 0) {
        const vazio = document.createElement("option");
        vazio.disabled = true;
        vazio.textContent = "Nenhum cliente cadastrado";
        select.appendChild(vazio);
        return;
    }

    clientes.forEach(cliente => {
        const opcao = document.createElement("option");

        opcao.value = String(cliente.id);
        opcao.textContent =
            `${cliente.nome} - ${cliente.telefone}`;

        select.appendChild(opcao);
    });

    select.value = valorAtual;
}

// ========================================
// PREENCHER SERVIÇOS NA AGENDA
// ========================================

function preencherServicosAgenda() {
    const select = document.getElementById("servicoCompromisso");

    if (!select) return;

    const valorAtual = select.value;

    select.replaceChildren();

    const inicial = document.createElement("option");
    inicial.value = "";
    inicial.textContent = "Selecione um serviço";
    select.appendChild(inicial);

    const disponiveis = servicos.filter(
        servico => servico.ativo !== false
    );

    if (disponiveis.length === 0) {
        const vazio = document.createElement("option");
        vazio.disabled = true;
        vazio.textContent = "Nenhum serviço cadastrado";
        select.appendChild(vazio);
        atualizarHorarioFimAgenda();
        return;
    }

    disponiveis.forEach(servico => {
        const opcao = document.createElement("option");

        opcao.value = String(servico.id);
        opcao.textContent =
            `${servico.nome} - ${servico.duracao_minutos} minutos`;

        select.appendChild(opcao);
    });

    select.value = valorAtual;

    atualizarHorarioFimAgenda();
}

// ========================================
// CALCULAR PREVISÃO DE TÉRMINO
// ========================================

function atualizarHorarioFimAgenda() {
    const inicio = document.getElementById(
        "dataInicioCompromisso"
    );

    const servicoSelect = document.getElementById(
        "servicoCompromisso"
    );

    const fim = document.getElementById("fimCompromisso");

    if (!inicio || !servicoSelect || !fim) return;

    const servico = servicos.find(
        item => String(item.id) === servicoSelect.value
    );

    if (!inicio.value || !servico) {
        fim.value = "";
        return;
    }

    const dataInicio = new Date(inicio.value);

    if (Number.isNaN(dataInicio.getTime())) {
        fim.value = "";
        return;
    }

    const dataFim = new Date(
        dataInicio.getTime() +
        Number(servico.duracao_minutos) * 60000
    );

    fim.value = dataFim.toLocaleString("pt-BR", {
        dateStyle: "short",
        timeStyle: "short"
    });
}

document.getElementById("dataInicioCompromisso")
    ?.addEventListener("change", atualizarHorarioFimAgenda);

document.getElementById("servicoCompromisso")
    ?.addEventListener("change", atualizarHorarioFimAgenda);

// ========================================
// CADASTRAR AGENDAMENTO
// ========================================

const formCompromisso = document.getElementById(
    "formCompromisso"
);

if (formCompromisso) {
    formCompromisso.addEventListener("submit", async evento => {
        evento.preventDefault();

        limparMensagem("mensagemCompromisso");

        const clienteId = Number(
            document.getElementById("clienteCompromisso").value
        );

        const servicoId = Number(
            document.getElementById("servicoCompromisso").value
        );

        const dataInicio = document.getElementById(
            "dataInicioCompromisso"
        ).value;

        const observacoes = document.getElementById(
            "descricaoCompromisso"
        ).value.trim();

        const cliente = clientes.find(
            item => item.id === clienteId
        );

        const servico = servicos.find(
            item => item.id === servicoId
        );

        if (!cliente || !servico) {
            mostrarMensagem(
                "mensagemCompromisso",
                "Selecione um cliente e um serviço.",
                "erro"
            );
            return;
        }

        if (!dataInicio) {
            mostrarMensagem(
                "mensagemCompromisso",
                "Informe a data e o horário.",
                "erro"
            );
            return;
        }

        const inicio = new Date(dataInicio);

        if (Number.isNaN(inicio.getTime())) {
            mostrarMensagem(
                "mensagemCompromisso",
                "Data e horário inválidos.",
                "erro"
            );
            return;
        }

        const fim = new Date(
            inicio.getTime() +
            Number(servico.duracao_minutos) * 60000
        );

        const dados = {
            cliente: {
                id: clienteId
            },

            servico: {
                id: servicoId
            },

            data_hora_inicio: inicio.toISOString(),
            data_hora_fim: fim.toISOString(),

            status: "pendente",

            observacoes: observacoes || null
        };

        const botao = document.getElementById(
            "btnSalvarCompromisso"
        );

        botao.disabled = true;

        try {
            await requisicaoAPI(
                API.agendamentos,
                "POST",
                dados
            );

            mostrarMensagem(
                "mensagemCompromisso",
                "Agendamento cadastrado com sucesso!"
            );

            formCompromisso.reset();

            atualizarHorarioFimAgenda();

            await carregarAgendamentos();

        } catch (erro) {
            mostrarMensagem(
                "mensagemCompromisso",
                erro.message,
                "erro"
            );

        } finally {
            botao.disabled = false;
        }
    });
}


// ========================================
// INICIALIZAÇÃO DO SISTEMA
// ========================================

async function iniciarSistema() {
    atualizarResumo();

    // Cada recurso é carregado separadamente.
    // Se uma rota falhar, as outras ainda podem carregar.

    const resultados = await Promise.allSettled([
        carregarClientes(),
        carregarServicos(),
        carregarAgendamentos(),
    ]);

    resultados.forEach((resultado, indice) => {
        if (resultado.status === "rejected") {
            console.error(
                `Falha ao carregar o recurso ${indice + 1}:`,
                resultado.reason
            );
        }
    });

    atualizarResumo();
}

iniciarSistema();
