# Documentação da API — Glow Beauty

## 1. Introdução

Esta documentação descreve os endpoints da API do Glow Beauty, sistema de gerenciamento de clientes e compromissos de um salão de beleza.

**Base URL:** confirmar com a desenvolvedora back-end.

## 2. Métodos HTTP

| Método | Finalidade |
|---|---|
| GET | Consultar informações |
| POST | Cadastrar informações |
| PUT | Atualizar informações |
| DELETE | Excluir informações |

## 3. Endpoints de compromissos

Os endpoints abaixo são exemplos e devem ser confirmados com a implementação real.

### 3.1 Cadastrar compromisso

**Método:** POST

**Rota:** `/compromissos`

**Finalidade:** cadastrar um novo compromisso.

**Exemplo de requisição:**

```json
{
  "titulo": "Reunião",
  "descricao": "Reunião de equipe",
  "data_inicio": "2026-12-05T14:00:00",
  "data_fim": "2026-12-05T15:00:00"
}
```

**Resposta esperada:** registro criado.

**Status:** 201 Created.

### 3.2 Listar compromissos

**Método:** GET

**Rota:** `/compromissos`

**Finalidade:** listar os compromissos cadastrados.

**Parâmetros:** filtros de data, caso implementados.

**Status:** 200 OK.

### 3.3 Consultar compromisso

**Método:** GET

**Rota:** `/compromissos/:id`

**Finalidade:** consultar um compromisso pelo identificador.

**Parâmetro:** `id`.

**Status:** 200 OK ou 404 Not Found.

### 3.4 Alterar compromisso

**Método:** PUT

**Rota:** `/compromissos/:id`

**Finalidade:** atualizar um compromisso.

**Parâmetro:** `id`.

**Status:** 200 OK, 400 Bad Request, 404 Not Found ou 409 Conflict.

### 3.5 Excluir compromisso

**Método:** DELETE

**Rota:** `/compromissos/:id`

**Finalidade:** excluir um compromisso.

**Parâmetro:** `id`.

**Status:** 204 No Content ou 404 Not Found.

## 4. Códigos de resposta

| Código | Descrição |
|---|---|
| 200 | Requisição realizada com sucesso |
| 201 | Registro criado |
| 204 | Operação concluída sem conteúdo de resposta |
| 400 | Dados inválidos |
| 404 | Registro não encontrado |
| 409 | Conflito de horário ou de dados |

## 5. Endpoints de clientes

Adicionar nesta seção as rotas reais de cadastro, listagem, consulta, alteração e exclusão de clientes, após confirmação com o back-end.

## 6. Observações

Esta documentação deverá ser atualizada conforme os endpoints forem implementados ou modificados.

Os exemplos e códigos de resposta apresentados devem ser conferidos com a implementação real antes da entrega.
