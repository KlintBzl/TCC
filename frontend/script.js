/*
 * GLOW BEAUTY - JavaScript do frontend
 *
 * Compromissos: preparados para a API NestJS em /compromissos.
 * Clientes e serviços: CRUD de interface usando localStorage enquanto
 * o backend não disponibilizar e documentar suas rotas.
 *
 * Para publicar o frontend, substitua API_BASE_URL pela URL HTTPS pública
 * do backend.
 */

const API_BASE_URL = "http://localhost:3000";
const API_COMPROMISSOS = `${API_BASE_URL}/compromissos`;

const DADOS_INICIAIS = {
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
        }
    ]
};


// ========================================
// DADOS LOCAIS
// ========================================

function lerDados(chave) {
    try {
        const salvo = localStorage.getItem(`glowBeauty_${chave}`);

        if (salvo !== null) {
            const dados = JSON.parse(salvo);
            return Array.isArray(dados) ? dados : [];
        }

        const iniciais = DADOS_INICIAIS[chave] || [];

        localStorage.setItem(
            `glowBeauty_${chave}`,
            JSON.stringify(iniciais)
        );

        return [...iniciais];

    } catch (erro) {
        console.error(`Erro ao ler ${chave} do navegador:`, erro);
        return [];
    }
}


function salvarDados(chave, dados) {
    try {
        localStorage.setItem(
            `glowBeauty_${chave}`,
            JSON.stringify(dados)
        );

        return true;

    } catch (erro) {
        console.error(`Erro ao salvar ${chave}:`, erro);
        return false;
    }
}


let clientes = lerDados("clientes");
let servicos = lerDados("servicos");
let compromissos = [];

let editandoClienteId = null;
let editandoServicoId = null;
let editandoCompromissoId = null;

const paginaAtual = document.body.dataset.page;


// ========================================
// MENU DE NAVEGAÇÃO
// ========================================

document.querySelectorAll("[data-link]").forEach(link => {
    if (link.dataset.link === paginaAtual) {
        link.classList.add("ativo");
        link.setAttribute("aria-current", "page");
    }
});


// ========================================
// CONEXÃO COM A API NESTJS
// ========================================

async function requisicaoAPI(url, metodo = "GET", dados = null) {

    const configuracao = {
        method: metodo,
        headers: {
            Accept: "application/json"
        }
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
            "Não foi possível conectar ao backend. Confira se a API está ligada e se a URL está correta."
        );
    }

    if (resposta.status === 204) {
        return null;
    }

    const texto = await resposta.text();

    let resultado = null;

    if (texto.trim()) {
        try {
            resultado = JSON.parse(texto);

        } catch {
            console.error("Resposta que não é JSON:", texto);

            throw new Error(
                `A API retornou uma resposta inválida (HTTP ${resposta.status}).`
            );
        }
    }

    if (!resposta.ok) {

        const detalhe =
            resultado?.message ||
            resultado?.mensagem;

        if (resposta.status === 404) {
            throw new Error(
                "Rota /compromissos não encontrada (404). O módulo e o controller precisam estar registrados no NestJS."
            );
        }

        throw new Error(
            detalhe || `A API respondeu com erro HTTP ${resposta.status}.`
        );
    }

    return resultado;
}


// ========================================
// IDENTIFICAR LISTA DA RESPOSTA DA API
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


function obterIdCompromisso(item) {
    return item?.id ??
        item?.id_compromisso ??
        item?.idCompromisso;
}


// ========================================
// CARREGAR COMPROMISSOS
// ========================================

async function carregarCompromissos() {

    if (paginaAtual !== "inicio" && paginaAtual !== "agenda") {
        return;
    }

    try {

        const resultado = await requisicaoAPI(API_COMPROMISSOS);

        compromissos = extrairLista(resultado);

        atualizarResumo();
        renderizarAgenda();
        renderizarResumoAgenda();
        preencherSelectsAgendamento();

        mostrarMensagem(
            "mensagemCompromisso",
            "",
            "sucesso"
        );

    } catch (erro) {

        console.error("Falha ao carregar compromissos:", erro);

        compromissos = [];

        atualizarResumo();
        renderizarAgenda();
        renderizarResumoAgenda();

        mostrarMensagem(
            "mensagemCompromisso",
            erro.message,
            "erro"
        );

        const aviso = document.getElementById("avisoApi");

        if (aviso) {
            aviso.textContent = erro.message;
        }
    }
}


// ========================================
// MENSAGENS DO SISTEMA
// ========================================

function mostrarMensagem(id, texto, tipo = "sucesso") {

    const elemento = document.getElementById(id);

    if (!elemento) {
        return;
    }

    elemento.textContent = texto;
    elemento.className = `mensagem ${tipo}`;
}


// ========================================
// FORMATAR DATA E HORA
// ========================================

function obterDataInicio(compromisso) {
    return compromisso.data_inicio ||
           compromisso.dataInicio ||
           compromisso.data_agendamento ||
           compromisso.dataAgendamento ||
           compromisso.data ||
           "";
}

function obterDataFim(compromisso) {
    return compromisso.data_fim ||
           compromisso.dataFim ||
           "";
}

function formatarData(valor) {
    if (!valor) return "Data não informada";

    const partes = String(valor).match(/^(\d{4})-(\d{2})-(\d{2})/);

    if (partes) {
        return `${partes[3]}/${partes[2]}/${partes[1]}`;
    }

    return "Data não disponível";
}

function formatarHorario(valor) {
    if (!valor) return "Horário não informado";

    const partes = String(valor).match(/[T ](\d{2}):(\d{2})/);

    if (partes) {
        return `${partes[1]}:${partes[2]}`;
    }

    return "Horário não disponível";
}


function paraInputDateTime(valor) {

    if (!valor) {
        return "";
    }

    const data = new Date(valor);

    if (Number.isNaN(data.getTime())) {
        return String(valor).slice(0, 16);
    }

    const pad = numero => String(numero).padStart(2, "0");

    return `${data.getFullYear()}-${pad(data.getMonth() + 1)}-${pad(data.getDate())}T${pad(data.getHours())}:${pad(data.getMinutes())}`;
}


function converterLocalParaAPI(valor) {

    // O campo datetime-local não inclui segundos nem fuso horário.
    return valor.length === 16 ? `${valor}:00` : valor;
}


function somarMinutosLocal(valor, minutos) {

    const data = new Date(valor);

    if (Number.isNaN(data.getTime())) {
        return "";
    }

    data.setMinutes(data.getMinutes() + Number(minutos || 0));

    const pad = numero => String(numero).padStart(2, "0");

    return `${data.getFullYear()}-${pad(data.getMonth() + 1)}-${pad(data.getDate())}T${pad(data.getHours())}:${pad(data.getMinutes())}`;
}


// ========================================
// ATUALIZAR RESUMO DA PÁGINA INICIAL
// ========================================

function atualizarResumo() {

    const totalClientes =
        document.getElementById("totalClientes");

    const totalServicos =
        document.getElementById("totalServicos");

    const totalAgendamentos =
        document.getElementById("totalAgendamentos");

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
// PREENCHER CLIENTES E SERVIÇOS NA AGENDA
// ========================================

function preencherSelectsAgendamento() {

    const selectCliente =
        document.getElementById("clienteCompromisso");

    const selectServico =
        document.getElementById("servicoCompromisso");

    if (!selectCliente || !selectServico) {
        return;
    }

    const clienteSelecionado = selectCliente.value;
    const servicoSelecionado = selectServico.value;

    selectCliente.replaceChildren(
        new Option("Selecione um cliente", "")
    );

    clientes.forEach(cliente => {
        selectCliente.add(
            new Option(cliente.nome, String(cliente.id))
        );
    });

    selectServico.replaceChildren(
        new Option("Selecione um serviço", "")
    );

    servicos.forEach(servico => {
        selectServico.add(
            new Option(
                `${servico.nome} (${servico.duracao} min)`,
                String(servico.id)
            )
        );
    });

    if (
        clientes.some(
            item => String(item.id) === clienteSelecionado
        )
    ) {
        selectCliente.value = clienteSelecionado;
    }

    if (
        servicos.some(
            item => String(item.id) === servicoSelecionado
        )
    ) {
        selectServico.value = servicoSelecionado;
    }

    atualizarPrevisaoTermino();
}


// ========================================
// CALCULAR PREVISÃO DE TÉRMINO
// ========================================

function atualizarPrevisaoTermino() {

    const campoInicio =
        document.getElementById("dataInicioCompromisso");

    const campoServico =
        document.getElementById("servicoCompromisso");

    const campoFim =
        document.getElementById("fimCompromisso");

    if (!campoInicio || !campoServico || !campoFim) {
        return;
    }

    const servico = servicos.find(
        item => String(item.id) === campoServico.value
    );

    if (!campoInicio.value || !servico) {
        campoFim.value = "";
        return;
    }

    const fim = somarMinutosLocal(
        campoInicio.value,
        servico.duracao
    );

    campoFim.value = fim
        ? formatarDataHora(fim)
        : "";
}


// ========================================
// IDENTIFICAR CLIENTE E SERVIÇO
// ========================================

function tituloCompromisso(cliente, servico) {
    return `${cliente.nome} — ${servico.nome}`;
}


function obterNomeCliente(compromisso) {

    if (typeof compromisso?.cliente === "string") {
        return compromisso.cliente;
    }

    return compromisso?.cliente?.nome ||
        compromisso?.nome_cliente ||
        compromisso?.cliente_nome ||
        "";
}


function obterNomeServico(compromisso) {

    if (typeof compromisso?.servico === "string") {
        return compromisso.servico;
    }

    return compromisso?.servico?.nome ||
        compromisso?.nome_servico ||
        compromisso?.servico_nome ||
        "";
}


// ========================================
// CRIAR CARTÃO DE COMPROMISSO
// ========================================

function criarItemCompromisso(compromisso, permitirAcoes = false) {

    const item = document.createElement("article");
    item.className = "item-compromisso";

    // DATA E HORÁRIO
    const horario = document.createElement("div");
    horario.className = "horario-compromisso";

    const data = document.createElement("strong");
    data.textContent = formatarData(obterDataInicio(compromisso));

    const hora = document.createElement("span");
    hora.textContent = "Horário: " +
        formatarHorario(obterDataInicio(compromisso));

    horario.append(data, hora);

    // INFORMAÇÕES DO CLIENTE E SERVIÇO
    const detalhe = document.createElement("div");
    detalhe.className = "detalhe-compromisso";

    const titulo = document.createElement("strong");
    titulo.textContent =
        compromisso.titulo || "Compromisso";

    const descricao = document.createElement("span");
    descricao.textContent =
        compromisso.descricao || "Sem observações";

    const termino = document.createElement("span");
    termino.textContent =
        "Término: " + formatarHorario(obterDataFim(compromisso));

    detalhe.append(titulo, descricao, termino);

    const lateral = document.createElement("div");
    lateral.className = "acoes-compromisso";

    const status = document.createElement("span");
    status.className = "status-compromisso";
    status.textContent = "Agendado";

    lateral.appendChild(status);

    if (permitirAcoes) {

        const id = obterIdCompromisso(compromisso);

        const editar = document.createElement("button");
        editar.type = "button";
        editar.className = "acao-tabela";
        editar.textContent = "Editar";

        editar.addEventListener("click", () => {
            iniciarEdicaoCompromisso(compromisso);
        });

        const excluir = document.createElement("button");
        excluir.type = "button";
        excluir.className = "acao-excluir";
        excluir.textContent = "Excluir";

        excluir.addEventListener("click", () => {
            excluirCompromisso(id);
        });

        lateral.append(editar, excluir);
    }

    item.append(horario, detalhe, lateral);

    return item;
}


// ========================================
// MOSTRAR PRÓXIMOS COMPROMISSOS NA INICIAL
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

    if (!proximos.length) {

        const vazio = document.createElement("p");

        vazio.className = "estado-vazio";

        vazio.textContent =
            "Nenhum compromisso retornado pela API.";

        area.appendChild(vazio);

        return;
    }

    proximos.forEach(item => {
        area.appendChild(criarItemCompromisso(item));
    });
}


// ========================================
// LISTAR E PESQUISAR AGENDA
// ========================================

function renderizarAgenda() {

    const area = document.getElementById("listaAgenda");

    if (!area) {
        return;
    }

    const busca = (
        document.getElementById("buscarCompromisso")?.value || ""
    )
        .trim()
        .toLocaleLowerCase("pt-BR");

    const dataFiltro =
        document.getElementById("filtroData")?.value || "";

    const filtrados = [...compromissos]
        .filter(item => {

            const clienteNome = obterNomeCliente(item);
            const servicoNome = obterNomeServico(item);

            const texto = `
                ${item.titulo || ""}
                ${item.descricao || ""}
                ${clienteNome}
                ${servicoNome}
            `.toLocaleLowerCase("pt-BR");

            const dataItem =
                (item.data_inicio || "").slice(0, 10);

            return texto.includes(busca) &&
                (!dataFiltro || dataItem === dataFiltro);
        })
        .sort((a, b) =>
            new Date(a.data_inicio) - new Date(b.data_inicio)
        );

    area.replaceChildren();

    const contador =
        document.getElementById("contadorAgenda");

    if (contador) {
        contador.textContent =
            `${filtrados.length} compromisso(s)`;
    }

    if (!filtrados.length) {

        const vazio = document.createElement("p");

        vazio.className = "estado-vazio";

        vazio.textContent = compromissos.length
            ? "Nenhum compromisso encontrado para este filtro."
            : "Nenhum compromisso cadastrado na API.";

        area.appendChild(vazio);

        return;
    }

    filtrados.forEach(item => {
        area.appendChild(
            criarItemCompromisso(item, true)
        );
    });
}


// ========================================
// LIMPAR FORMULÁRIO DE AGENDAMENTO
// ========================================

function limparFormularioCompromisso() {

    const form =
        document.getElementById("formCompromisso");

    if (form) {
        form.reset();
    }

    editandoCompromissoId = null;

    const titulo =
        document.getElementById("tituloFormularioCompromisso");

    const botao =
        document.getElementById("btnSalvarCompromisso");

    const cancelar =
        document.getElementById("btnCancelarEdicaoCompromisso");

    if (titulo) {
        titulo.textContent = "Agendar serviço";
    }

    if (botao) {
        botao.textContent = "Salvar agendamento";
    }

    if (cancelar) {
        cancelar.hidden = true;
    }

    atualizarPrevisaoTermino();
}


// ========================================
// EDITAR COMPROMISSO
// ========================================

function iniciarEdicaoCompromisso(compromisso) {

    const id = obterIdCompromisso(compromisso);

    if (id == null) {

        mostrarMensagem(
            "mensagemCompromisso",
            "A API não retornou o identificador deste compromisso; não é possível editar.",
            "erro"
        );

        return;
    }

    const selectCliente =
        document.getElementById("clienteCompromisso");

    const selectServico =
        document.getElementById("servicoCompromisso");

    const form =
        document.getElementById("formCompromisso");

    if (!form) {
        return;
    }

    const nomeCli = obterNomeCliente(compromisso);
    const nomeSer = obterNomeServico(compromisso);

    let clienteId =
        compromisso.clienteId ??
        compromisso.cliente_id ??
        compromisso.cliente?.id;

    let servicoId =
        compromisso.servicoId ??
        compromisso.servico_id ??
        compromisso.servico?.id;

    if (clienteId == null && compromisso.titulo) {

        const partes = compromisso.titulo.split(" — ");

        if (partes.length > 1) {

            const clienteEncontrado = clientes.find(
                item => item.nome === partes[0]
            );

            if (clienteEncontrado) {
                clienteId = clienteEncontrado.id;
            }

            const servicoEncontrado = servicos.find(
                item => item.nome === partes.slice(1).join(" — ")
            );

            if (servicoEncontrado) {
                servicoId = servicoEncontrado.id;
            }
        }
    }

    if (clienteId == null && nomeCli) {
        clienteId = clientes.find(
            item => item.nome === nomeCli
        )?.id;
    }

    if (servicoId == null && nomeSer) {
        servicoId = servicos.find(
            item => item.nome === nomeSer
        )?.id;
    }

    selectCliente.value =
        clienteId == null ? "" : String(clienteId);

    selectServico.value =
        servicoId == null ? "" : String(servicoId);

    document.getElementById(
        "dataInicioCompromisso"
    ).value = paraInputDateTime(compromisso.data_inicio);

    document.getElementById(
        "descricaoCompromisso"
    ).value = compromisso.descricao || "";

    editandoCompromissoId = id;

    document.getElementById(
        "tituloFormularioCompromisso"
    ).textContent = "Editar agendamento";

    document.getElementById(
        "btnSalvarCompromisso"
    ).textContent = "Salvar alterações";

    document.getElementById(
        "btnCancelarEdicaoCompromisso"
    ).hidden = false;

    atualizarPrevisaoTermino();

    form.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    if (!selectCliente.value || !selectServico.value) {

        mostrarMensagem(
            "mensagemCompromisso",
            "Confira os cadastros de cliente e serviço. A API precisa retornar ou manter esses dados para preencher a edição.",
            "erro"
        );
    }
}


// ========================================
// CADASTRAR E ATUALIZAR COMPROMISSO
// ========================================

const formCompromisso =
    document.getElementById("formCompromisso");

if (formCompromisso) {

    preencherSelectsAgendamento();

    document.getElementById(
        "servicoCompromisso"
    )?.addEventListener("change", atualizarPrevisaoTermino);

    document.getElementById(
        "dataInicioCompromisso"
    )?.addEventListener("change", atualizarPrevisaoTermino);

    document.getElementById(
        "btnCancelarEdicaoCompromisso"
    )?.addEventListener("click", limparFormularioCompromisso);

    formCompromisso.addEventListener("submit", async evento => {

        evento.preventDefault();

        const cliente = clientes.find(
            item =>
                String(item.id) ===
                document.getElementById("clienteCompromisso").value
        );

        const servico = servicos.find(
            item =>
                String(item.id) ===
                document.getElementById("servicoCompromisso").value
        );

        const inicioLocal =
            document.getElementById("dataInicioCompromisso").value;

        const observacoes =
            document.getElementById("descricaoCompromisso").value.trim();

        if (!cliente || !servico || !inicioLocal) {

            mostrarMensagem(
                "mensagemCompromisso",
                "Selecione um cliente, um serviço e a data do atendimento.",
                "erro"
            );

            return;
        }

        const fimLocal = somarMinutosLocal(
            inicioLocal,
            servico.duracao
        );

        if (
            !fimLocal ||
            new Date(fimLocal) <= new Date(inicioLocal)
        ) {

            mostrarMensagem(
                "mensagemCompromisso",
                "Confira a data e a duração do serviço.",
                "erro"
            );

            return;
        }

        // A documentação recebida especifica somente estes quatro campos.
        // O nome do cliente e do serviço fica no título para identificação na agenda.

        const dados = {
            titulo: tituloCompromisso(cliente, servico),

            descricao: observacoes ||
                `Atendimento de ${cliente.nome} para o serviço ${servico.nome}.`,

            data_inicio: converterLocalParaAPI(inicioLocal),

            data_fim: converterLocalParaAPI(fimLocal)
        };

        const botao =
            document.getElementById("btnSalvarCompromisso");

        botao.disabled = true;

        try {

            if (editandoCompromissoId !== null) {

                await requisicaoAPI(
                    `${API_COMPROMISSOS}/${encodeURIComponent(editandoCompromissoId)}`,
                    "PUT",
                    dados
                );

                mostrarMensagem(
                    "mensagemCompromisso",
                    "Agendamento atualizado com sucesso!",
                    "sucesso"
                );

            } else {

                await requisicaoAPI(
                    API_COMPROMISSOS,
                    "POST",
                    dados
                );

                mostrarMensagem(
                    "mensagemCompromisso",
                    "Agendamento cadastrado com sucesso!",
                    "sucesso"
                );
            }

            limparFormularioCompromisso();

            await carregarCompromissos();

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
// EXCLUIR COMPROMISSO
// ========================================

async function excluirCompromisso(id) {

    if (id == null) {
        return;
    }

    if (!confirm("Deseja realmente excluir este compromisso?")) {
        return;
    }

    try {

        await requisicaoAPI(
            `${API_COMPROMISSOS}/${encodeURIComponent(id)}`,
            "DELETE"
        );

        mostrarMensagem(
            "mensagemCompromisso",
            "Compromisso excluído com sucesso!",
            "sucesso"
        );

        await carregarCompromissos();

    } catch (erro) {

        mostrarMensagem(
            "mensagemCompromisso",
            erro.message,
            "erro"
        );
    }
}


// ========================================
// CLIENTES - CRUD LOCAL
// ========================================

function renderizarClientes(filtro = "") {

    const corpo =
        document.getElementById("tabelaClientes");

    if (!corpo) {
        return;
    }

    corpo.replaceChildren();

    const termo = filtro
        .trim()
        .toLocaleLowerCase("pt-BR");

    const filtrados = clientes.filter(cliente =>
        `${cliente.nome} ${cliente.telefone} ${cliente.email || ""}`
            .toLocaleLowerCase("pt-BR")
            .includes(termo)
    );

    const contador =
        document.getElementById("contadorClientes");

    if (contador) {
        contador.textContent =
            `${clientes.length} cliente(s)`;
    }

    if (!filtrados.length) {

        const linha = corpo.insertRow();

        const celula = linha.insertCell();

        celula.colSpan = 4;
        celula.className = "estado-vazio";
        celula.textContent = "Nenhum cliente encontrado.";

        return;
    }

    filtrados.forEach(cliente => {

        const linha = corpo.insertRow();

        [
            cliente.nome,
            cliente.telefone,
            cliente.email || "—"
        ].forEach(valor => {
            linha.insertCell().textContent = valor;
        });

        const acoes = linha.insertCell();

        const editar = document.createElement("button");

        editar.type = "button";
        editar.className = "acao-tabela";
        editar.textContent = "Editar";

        editar.addEventListener("click", () => {
            iniciarEdicaoCliente(cliente);
        });

        const excluir = document.createElement("button");

        excluir.type = "button";
        excluir.className = "acao-excluir";
        excluir.textContent = "Excluir";

        excluir.addEventListener("click", () => {

            if (!confirm(
                `Deseja excluir o cadastro de ${cliente.nome}?`
            )) {
                return;
            }

            clientes = clientes.filter(
                item => item.id !== cliente.id
            );

            salvarDados("clientes", clientes);

            atualizarResumo();
            preencherSelectsAgendamento();

            renderizarClientes(
                document.getElementById("buscarCliente")?.value || ""
            );

            mostrarMensagem(
                "mensagemCliente",
                "Cliente excluído.",
                "sucesso"
            );
        });

        acoes.append(editar, excluir);
    });
}


// ========================================
// LIMPAR FORMULÁRIO DE CLIENTE
// ========================================

function limparFormularioCliente() {

    document.getElementById("formCliente")?.reset();

    editandoClienteId = null;

    const titulo =
        document.getElementById("tituloFormularioCliente");

    const botao =
        document.getElementById("btnSalvarCliente");

    const cancelar =
        document.getElementById("btnCancelarCliente");

    if (titulo) {
        titulo.textContent = "Cadastrar cliente";
    }

    if (botao) {
        botao.textContent = "Salvar cliente";
    }

    if (cancelar) {
        cancelar.hidden = true;
    }
}


// ========================================
// EDITAR CLIENTE
// ========================================

function iniciarEdicaoCliente(cliente) {

    editandoClienteId = cliente.id;

    document.getElementById("nomeCliente").value =
        cliente.nome;

    document.getElementById("telefoneCliente").value =
        cliente.telefone;

    document.getElementById("emailCliente").value =
        cliente.email || "";

    document.getElementById(
        "tituloFormularioCliente"
    ).textContent = "Editar cliente";

    document.getElementById(
        "btnSalvarCliente"
    ).textContent = "Salvar alterações";

    document.getElementById(
        "btnCancelarCliente"
    ).hidden = false;

    document.getElementById(
        "formCliente"
    ).scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// ========================================
// CADASTRAR OU ATUALIZAR CLIENTE
// ========================================

const formCliente =
    document.getElementById("formCliente");

if (formCliente) {

    document.getElementById(
        "btnCancelarCliente"
    )?.addEventListener("click", limparFormularioCliente);

    formCliente.addEventListener("submit", evento => {

        evento.preventDefault();

        const dados = new FormData(formCliente);

        const nome = String(
            dados.get("nome") || ""
        ).trim();

        const telefone = String(
            dados.get("telefone") || ""
        ).trim();

        const email = String(
            dados.get("email") || ""
        ).trim();

        if (nome.length < 2 || telefone.length < 8) {

            mostrarMensagem(
                "mensagemCliente",
                "Informe um nome e um telefone válidos.",
                "erro"
            );

            return;
        }

        if (editandoClienteId !== null) {

            clientes = clientes.map(item =>
                item.id === editandoClienteId
                    ? { ...item, nome, telefone, email }
                    : item
            );

            mostrarMensagem(
                "mensagemCliente",
                "Cliente atualizado com sucesso!",
                "sucesso"
            );

        } else {

            clientes.push({
                id: Date.now(),
                nome,
                telefone,
                email
            });

            mostrarMensagem(
                "mensagemCliente",
                "Cliente cadastrado com sucesso!",
                "sucesso"
            );
        }

        salvarDados("clientes", clientes);

        limparFormularioCliente();
        atualizarResumo();
        preencherSelectsAgendamento();

        renderizarClientes(
            document.getElementById("buscarCliente")?.value || ""
        );
    });
}


// ========================================
// SERVIÇOS - CRUD LOCAL
// ========================================

function renderizarServicos(filtro = "") {

    const corpo =
        document.getElementById("tabelaServicos");

    if (!corpo) {
        return;
    }

    corpo.replaceChildren();

    const termo = filtro
        .trim()
        .toLocaleLowerCase("pt-BR");

    const filtrados = servicos.filter(servico =>
        `${servico.nome} ${servico.descricao || ""}`
            .toLocaleLowerCase("pt-BR")
            .includes(termo)
    );

    const contador =
        document.getElementById("contadorServicos");

    if (contador) {
        contador.textContent =
            `${servicos.length} serviço(s)`;
    }

    if (!filtrados.length) {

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

        const acoes = linha.insertCell();

        const editar = document.createElement("button");

        editar.type = "button";
        editar.className = "acao-tabela";
        editar.textContent = "Editar";

        editar.addEventListener("click", () => {
            iniciarEdicaoServico(servico);
        });

        const excluir = document.createElement("button");

        excluir.type = "button";
        excluir.className = "acao-excluir";
        excluir.textContent = "Excluir";

        excluir.addEventListener("click", () => {

            if (!confirm(
                `Deseja excluir o serviço ${servico.nome}?`
            )) {
                return;
            }

            servicos = servicos.filter(
                item => item.id !== servico.id
            );

            salvarDados("servicos", servicos);

            atualizarResumo();
            preencherSelectsAgendamento();

            renderizarServicos(
                document.getElementById("buscarServico")?.value || ""
            );

            mostrarMensagem(
                "mensagemServico",
                "Serviço excluído.",
                "sucesso"
            );
        });

        acoes.append(editar, excluir);
    });
}


// ========================================
// LIMPAR FORMULÁRIO DE SERVIÇO
// ========================================

function limparFormularioServico() {

    document.getElementById("formServico")?.reset();

    editandoServicoId = null;

    const titulo =
        document.getElementById("tituloFormularioServico");

    const botao =
        document.getElementById("btnSalvarServico");

    const cancelar =
        document.getElementById("btnCancelarServico");

    if (titulo) {
        titulo.textContent = "Cadastrar serviço";
    }

    if (botao) {
        botao.textContent = "Salvar serviço";
    }

    if (cancelar) {
        cancelar.hidden = true;
    }
}


// ========================================
// EDITAR SERVIÇO
// ========================================

function iniciarEdicaoServico(servico) {

    editandoServicoId = servico.id;

    document.getElementById("nomeServico").value =
        servico.nome;

    document.getElementById("descricaoServico").value =
        servico.descricao || "";

    document.getElementById("duracaoServico").value =
        servico.duracao;

    document.getElementById("precoServico").value =
        servico.preco;

    document.getElementById(
        "tituloFormularioServico"
    ).textContent = "Editar serviço";

    document.getElementById(
        "btnSalvarServico"
    ).textContent = "Salvar alterações";

    document.getElementById(
        "btnCancelarServico"
    ).hidden = false;

    document.getElementById(
        "formServico"
    ).scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// ========================================
// CADASTRAR OU ATUALIZAR SERVIÇO
// ========================================

const formServico =
    document.getElementById("formServico");

if (formServico) {

    document.getElementById(
        "btnCancelarServico"
    )?.addEventListener("click", limparFormularioServico);

    formServico.addEventListener("submit", evento => {

        evento.preventDefault();

        const dados = new FormData(formServico);

        const nome = String(
            dados.get("nome") || ""
        ).trim();

        const descricao = String(
            dados.get("descricao") || ""
        ).trim();

        const duracao = Number(
            dados.get("duracao")
        );

        const preco = Number(
            dados.get("preco")
        );

        if (
            !nome ||
            !Number.isFinite(duracao) ||
            duracao <= 0 ||
            !Number.isFinite(preco) ||
            preco < 0
        ) {

            mostrarMensagem(
                "mensagemServico",
                "Confira o nome, a duração e o valor do serviço.",
                "erro"
            );

            return;
        }

        if (editandoServicoId !== null) {

            servicos = servicos.map(item =>
                item.id === editandoServicoId
                    ? { ...item, nome, descricao, duracao, preco }
                    : item
            );

            mostrarMensagem(
                "mensagemServico",
                "Serviço atualizado com sucesso!",
                "sucesso"
            );

        } else {

            servicos.push({
                id: Date.now(),
                nome,
                descricao,
                duracao,
                preco
            });

            mostrarMensagem(
                "mensagemServico",
                "Serviço cadastrado com sucesso!",
                "sucesso"
            );
        }

        salvarDados("servicos", servicos);

        limparFormularioServico();
        atualizarResumo();
        preencherSelectsAgendamento();

        renderizarServicos(
            document.getElementById("buscarServico")?.value || ""
        );
    });
}


// ========================================
// PESQUISA E FILTROS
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

        const busca =
            document.getElementById("buscarCompromisso");

        const data =
            document.getElementById("filtroData");

        if (busca) {
            busca.value = "";
        }

        if (data) {
            data.value = "";
        }

        renderizarAgenda();
    }
);


// ========================================
// INICIALIZAR SISTEMA
// ========================================

atualizarResumo();

renderizarResumoAgenda();

renderizarAgenda();

renderizarClientes();

renderizarServicos();

preencherSelectsAgendamento();

carregarCompromissos();