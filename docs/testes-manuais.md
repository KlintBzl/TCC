Integrante 5 — Engenheiro de Qualidade e DevOps
Entrega: primeiros casos de teste planejados

O objetivo dessa etapa é garantir que o sistema de agendamento de compromissos funcione corretamente, evitando erros no cadastro, dados inválidos e conflitos de horários.

1. Estudar as ferramentas de teste
Vitest: ferramenta utilizada para realizar testes automatizados no código JavaScript ou TypeScript. Permite verificar se funções e regras do sistema estão funcionando corretamente.

Supertest: biblioteca utilizada para testar as rotas HTTP de uma API, verificando se elas retornam as respostas esperadas.

2. O que precisará ser testado?
Os principais pontos que deverão receber testes são:

Cadastro de compromissos.

Validação dos campos obrigatórios.

Verificação de datas e horários válidos.

Identificação de horários já ocupados.

Edição de compromissos.

Exclusão de compromissos.

Consulta dos compromissos cadastrados.

3. Primeiros cenários de teste
Situação

Resultado esperado

Cadastrar compromisso válido

Cadastro realizado com sucesso

Cadastrar sem título

Erro de validação

Cadastrar sem data

Erro de validação

Cadastrar sem horário

Erro de validação

Cadastrar com título vazio

Erro de validação

Cadastrar com data inválida

Erro de validação

Cadastrar em horário já ocupado

Erro de conflito

Editar compromisso existente

Alteração realizada

Excluir compromisso existente

Exclusão realizada

Consultar compromissos

Lista de compromissos exibida

4. Dados inválidos que o sistema deverá rejeitar
O sistema deverá impedir:

Título vazio ou não informado.

Data inexistente ou em formato inválido.

Horário fora do formato esperado.

Campos obrigatórios não preenchidos.

Informações em formatos incorretos.

Cadastro em horários que já estejam ocupados.

5. Teste da regra de conflito de horários
A regra de conflito serve para impedir que dois compromissos sejam cadastrados no mesmo horário.

Exemplo prático:

Compromisso

Horário

Resultado

Reunião

09:00

Permitido
Consulta

09:00

Conflito
Almoço

12:00

Permitido
O sistema deverá verificar se já existe um compromisso na mesma data e horário antes de permitir um novo cadastro.

Também será importante testar horários consecutivos e compromissos com durações diferentes, caso o sistema trabalhe com duração.

6. Verificação do arquivo .gitignore
O arquivo .gitignore deverá impedir que arquivos desnecessários ou confidenciais sejam enviados ao GitHub.

Exemplo:

# Variáveis de ambiente
.env
.env.local
.env.development
.env.production

# Dependências
node_modules/

# Arquivos de compilação
dist/

# Logs
*.log
Importante: o arquivo .env não deve ser enviado ao repositório, pois pode conter senhas, chaves e outras informações privadas.

7. Resultado esperado da entrega
Ao finalizar essa etapa, teremos:

Ferramentas Vitest e Supertest estudadas.

Principais funcionalidades que precisam de testes identificadas.

Primeiros cenários de teste documentados.

Dados inválidos identificados.

Regra de conflito de horários planejada.

Arquivo .gitignore verificado.

Entrega planejada
Conclusão: Como Engenheiro de Qualidade e DevOps, minha responsabilidade é garantir que o sistema de agendamento seja confiável, seguro e livre de erros, planejando testes que verifiquem tanto os cadastros válidos quanto as situações em que o sistema deve impedir uma operação.
