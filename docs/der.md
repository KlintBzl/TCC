# DER — Diagrama Entidade-Relacionamento
## Projeto Glow Beauty

### 1. Descrição

O Diagrama Entidade-Relacionamento representa a estrutura de dados do sistema Glow Beauty, mostrando as entidades, seus atributos e os relacionamentos entre elas.

O modelo abaixo considera duas entidades principais: Cliente e Compromisso.

### 2. Diagrama

```mermaid
erDiagram
    CLIENTE ||--o{ COMPROMISSO : possui

    CLIENTE {
        int id PK
        string nome
        string telefone
        string email
    }

    COMPROMISSO {
        int id PK
        string titulo
        string descricao
        datetime data_inicio
        datetime data_fim
        string status
        int cliente_id FK
    }
```

### 3. Descrição das entidades

**CLIENTE**

Armazena as informações dos clientes cadastrados no sistema.

Atributos:
- id: identificador único do cliente (chave primária).
- nome: nome do cliente.
- telefone: telefone para contato.
- email: endereço de e-mail do cliente.

**COMPROMISSO**

Armazena os compromissos registrados na agenda do salão.

Atributos:
- id: identificador único do compromisso (chave primária).
- titulo: título ou identificação do compromisso.
- descricao: informações adicionais sobre o compromisso.
- data_inicio: data e horário de início.
- data_fim: data e horário de término.
- status: situação do compromisso.
- cliente_id: identificador do cliente relacionado (chave estrangeira).

### 4. Relacionamento

Um cliente pode possuir vários compromissos cadastrados no sistema.

Cada compromisso está associado a um único cliente.

Cardinalidade:
- Cliente: 1.
- Compromisso: 0 ou muitos.

### 5. Chaves

- **Chave primária (PK):** identifica exclusivamente cada registro.
- **Chave estrangeira (FK):** `cliente_id`, na entidade COMPROMISSO, relaciona o compromisso ao cliente cadastrado.

### 6. Observação

Este DER é um modelo de referência baseado nos requisitos do projeto. Antes de considerá-lo definitivo, é necessário conferir os nomes dos campos, os tipos de dados, as chaves e os relacionamentos com as entidades realmente implementadas no PostgreSQL e no back-end.
