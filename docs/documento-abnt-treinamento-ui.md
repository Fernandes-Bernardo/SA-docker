# NOME DA INSTITUIÇÃO

## CURSO TÉCNICO / DESENVOLVIMENTO DE SISTEMAS

**TREINAMENTO PARA UTILIZAÇÃO DE INTERFACE GRÁFICA BASEADA NA API SA DOCKER**

Nome do aluno: ______________________________________

Professor(a): _______________________________________

Cidade

2026

\pagebreak

# TREINAMENTO PARA UTILIZAÇÃO DE INTERFACE GRÁFICA BASEADA NA API SA DOCKER

Documento de treinamento apresentado como material de apoio para utilização de uma interface gráfica hipotética integrada à API SA Docker, desenvolvida com Node.js, Express e SQLite.

Cidade

2026

\pagebreak

# RESUMO

Este documento apresenta um roteiro de treinamento para usuários finais e operadores de uma interface gráfica hipotética integrada à API SA Docker. A aplicação tem como objetivo permitir o cadastro de pessoas, o cadastro de áreas ou funções, a consulta de registros e o lançamento de acessos de entrada e saída. O treinamento descreve os principais recursos da interface, os dados obrigatórios em cada operação, os retornos esperados do sistema e os cuidados necessários para evitar erros de uso. A documentação foi estruturada em formato acadêmico simplificado, com organização inspirada nas normas ABNT.

**Palavras-chave:** API. Interface gráfica. Treinamento. Controle de acesso. Express.

\pagebreak

# SUMÁRIO

1. INTRODUÇÃO
2. OBJETIVOS
3. VISÃO GERAL DO SISTEMA
4. PERFIL DOS USUÁRIOS
5. REQUISITOS PARA UTILIZAÇÃO
6. ROTEIRO DE TREINAMENTO DA INTERFACE
7. FLUXOS OPERACIONAIS
8. MENSAGENS E TRATAMENTO DE ERROS
9. BOAS PRÁTICAS DE USO
10. AVALIAÇÃO DO TREINAMENTO
11. CONSIDERAÇÕES FINAIS
12. REFERÊNCIAS

\pagebreak

# 1 INTRODUÇÃO

A API SA Docker é uma aplicação de apoio ao gerenciamento de pessoas, áreas/funções e registros de acesso. Embora a implementação atual seja uma API REST, este documento considera um cenário em que exista uma interface gráfica para facilitar o uso por operadores, administradores e usuários responsáveis pelo controle de movimentações.

A interface gráfica proposta teria telas para cadastro de pessoas, cadastro de áreas, consulta de pessoas cadastradas, consulta individual por identificador e registro de acessos. O objetivo deste treinamento é orientar o usuário sobre como navegar pela interface e realizar as principais operações de forma segura e padronizada.

# 2 OBJETIVOS

## 2.1 Objetivo geral

Capacitar usuários para utilizar uma interface gráfica integrada à API SA Docker, garantindo que cadastros, consultas e registros de acesso sejam realizados corretamente.

## 2.2 Objetivos específicos

- Apresentar a finalidade da aplicação.
- Explicar os campos obrigatórios de cada tela.
- Demonstrar o fluxo de cadastro de pessoas.
- Demonstrar o fluxo de cadastro de áreas ou funções.
- Demonstrar o fluxo de registro de acesso.
- Orientar sobre mensagens de erro e validações.
- Padronizar boas práticas de operação.

# 3 VISÃO GERAL DO SISTEMA

A API disponibiliza recursos relacionados a três grupos principais:

- Pessoas: representam usuários, funcionários, visitantes ou colaboradores cadastrados no sistema.
- Áreas/funções: representam setores, permissões, cargos ou áreas de acesso.
- Acessos: representam registros de entrada ou saída de uma pessoa em uma área.

Em uma interface gráfica, esses recursos poderiam ser organizados em um menu lateral com as seguintes opções:

- Dashboard;
- Pessoas;
- Áreas/Funções;
- Acessos;
- Documentação da API;
- Configurações.

A documentação técnica da API pode ser acessada, quando o servidor estiver em execução, pelo endereço:

`http://localhost:3000/docs`

# 4 PERFIL DOS USUÁRIOS

O treinamento considera três perfis principais:

- Administrador: responsável por cadastrar áreas/funções e acompanhar os dados gerais do sistema.
- Operador: responsável por cadastrar pessoas e registrar entradas ou saídas.
- Consulta: usuário com permissão apenas para visualizar informações cadastradas.

Caso a interface venha a possuir autenticação futuramente, recomenda-se que cada perfil tenha permissões específicas.

# 5 REQUISITOS PARA UTILIZAÇÃO

Para utilizar a interface hipotética, o usuário deve possuir:

- acesso ao endereço da aplicação;
- navegador atualizado;
- conexão com o servidor da API;
- conhecimento básico dos dados que serão cadastrados;
- autorização para manipular informações de pessoas e acessos.

Antes do uso, o servidor da API deve estar disponível em:

`http://localhost:3000`

# 6 ROTEIRO DE TREINAMENTO DA INTERFACE

## 6.1 Tela inicial

Ao acessar a interface, o usuário visualizaria um painel inicial contendo o status do serviço e atalhos para as principais funcionalidades.

Informações sugeridas para a tela inicial:

- status da API;
- total de pessoas cadastradas;
- total de áreas cadastradas;
- últimos acessos registrados;
- botão para novo cadastro de pessoa;
- botão para registrar novo acesso.

## 6.2 Cadastro de pessoas

Na tela Pessoas, o operador deve selecionar a opção Novo cadastro. A interface exibiria um formulário com os seguintes campos:

| Campo | Obrigatório | Exemplo | Observação |
| --- | --- | --- | --- |
| Nome de usuário | Sim | Ana Souza | Corresponde ao campo `username`. |
| Idade | Sim | 29 | Deve ser um número. |
| Função | Sim | Administracao | Corresponde ao campo `role`. |

Após preencher os dados, o operador deve clicar em Salvar. A interface enviaria os dados para o endpoint:

`POST /pessoas`

Exemplo de dados enviados:

```json
{
  "username": "Ana Souza",
  "age": 29,
  "role": "Administracao"
}
```

Resultado esperado:

- status HTTP `201`;
- pessoa cadastrada com identificador gerado automaticamente.

## 6.3 Consulta de pessoas

Na tela Pessoas, a interface deve apresentar uma tabela com os usuários cadastrados. Essa listagem utiliza o endpoint:

`GET /pessoas`

Colunas sugeridas:

- ID;
- nome;
- idade;
- função;
- ações.

Para visualizar os detalhes de uma pessoa, o usuário poderia clicar em Ver detalhes. A interface utilizaria:

`GET /pessoas/{id}`

Caso o ID informado não exista, a API retorna a mensagem `User not found!`.

## 6.4 Cadastro de áreas ou funções

Na tela Áreas/Funções, o administrador deve selecionar a opção Nova área. A interface exibiria um formulário com os seguintes campos:

| Campo | Obrigatório | Exemplo | Observação |
| --- | --- | --- | --- |
| Nome | Sim | Laboratorio | Corresponde ao campo `name`. |
| Descrição | Sim | Area de testes e analise tecnica | Corresponde ao campo `description`. |

Endpoint utilizado:

`POST /role`

Exemplo de dados enviados:

```json
{
  "name": "Laboratorio",
  "description": "Area de testes e analise tecnica"
}
```

Resultado esperado:

- status HTTP `201`;
- área/função cadastrada com ID automático.

## 6.5 Consulta de área ou função

A interface poderia permitir a busca de uma área pelo identificador. O endpoint utilizado seria:

`GET /role/{id}`

Caso o identificador seja inválido, a API retorna `Invalid ID`. Caso a área não exista, retorna `Role not found!`.

## 6.6 Registro de acesso

Na tela Acessos, o operador deve selecionar a opção Novo acesso. O formulário deve conter:

| Campo | Obrigatório | Exemplo | Observação |
| --- | --- | --- | --- |
| Pessoa | Sim | 1 | Deve corresponder a uma pessoa cadastrada. |
| Área | Sim | 2 | Deve corresponder a uma área/função cadastrada. |
| Tipo | Sim | entrada | Pode representar entrada ou saída. |

Endpoint utilizado:

`POST /accesso`

Exemplo de dados enviados:

```json
{
  "pessoaId": 1,
  "areaId": 2,
  "tipo": "entrada"
}
```

A data e hora do acesso são geradas automaticamente pela API por meio da função `DateNow()`.

Resultado esperado:

- status HTTP `201`;
- registro criado com ID, pessoa, área, tipo e data/hora.

# 7 FLUXOS OPERACIONAIS

## 7.1 Fluxo de cadastro completo

1. Acessar a interface.
2. Abrir a tela Áreas/Funções.
3. Cadastrar uma área ou função.
4. Abrir a tela Pessoas.
5. Cadastrar uma pessoa vinculada a uma função.
6. Abrir a tela Acessos.
7. Registrar a entrada ou saída da pessoa.
8. Conferir se o registro foi criado com sucesso.

## 7.2 Fluxo de registro de entrada

1. Selecionar a pessoa cadastrada.
2. Selecionar a área de destino.
3. Escolher o tipo `entrada`.
4. Confirmar o registro.
5. Verificar mensagem de sucesso.

## 7.3 Fluxo de registro de saída

1. Selecionar a pessoa cadastrada.
2. Selecionar a área relacionada.
3. Escolher o tipo `saida`.
4. Confirmar o registro.
5. Verificar mensagem de sucesso.

# 8 MENSAGENS E TRATAMENTO DE ERROS

A interface deve exibir mensagens claras para o usuário. Abaixo estão os principais retornos da API:

| Situação | Status | Mensagem | Orientação ao usuário |
| --- | --- | --- | --- |
| Campos inválidos | 400 | Invalid fields! | Conferir se todos os campos obrigatórios foram preenchidos no tipo correto. |
| ID inválido | 400 | Invalid ID | Informar um identificador numérico válido. |
| Pessoa não encontrada | 404 | User not found! | Verificar se a pessoa foi cadastrada anteriormente. |
| Área/função não encontrada | 404 | Role not found! | Verificar se a área/função foi cadastrada anteriormente. |
| Cadastro criado | 201 | Objeto criado | Conferir os dados retornados na tela. |

# 9 BOAS PRÁTICAS DE USO

Recomenda-se que os usuários sigam as seguintes orientações:

- cadastrar áreas/funções antes de registrar acessos;
- conferir os dados da pessoa antes de salvar;
- evitar duplicidade de nomes quando possível;
- registrar entradas e saídas no momento em que ocorrerem;
- revisar mensagens de erro antes de repetir uma operação;
- utilizar a documentação Swagger para validar exemplos de requisição;
- manter o servidor da API ativo durante o uso da interface.

# 10 AVALIAÇÃO DO TREINAMENTO

Ao final do treinamento, o participante deve ser capaz de:

- cadastrar uma nova pessoa;
- cadastrar uma nova área/função;
- consultar uma pessoa pelo ID;
- consultar uma área/função pelo ID;
- registrar um acesso de entrada;
- registrar um acesso de saída;
- identificar e corrigir erros simples de preenchimento.

Sugestão de atividade prática:

1. Cadastrar a área `Recepcao`.
2. Cadastrar a pessoa `Marina Costa`, idade `31`, função `Recepcao`.
3. Registrar uma entrada para essa pessoa.
4. Registrar uma saída para essa pessoa.
5. Consultar a pessoa cadastrada pelo ID.

# 11 CONSIDERAÇÕES FINAIS

A interface gráfica proposta serviria como camada de apoio para facilitar o uso da API SA Docker por usuários que não trabalham diretamente com requisições HTTP. A organização das telas deve priorizar clareza, validação de campos e mensagens objetivas, garantindo que as operações sejam realizadas com segurança.

O treinamento apresentado neste documento pode ser utilizado como base para aulas, demonstrações, manuais internos ou validação de requisitos de uma futura interface.

# 12 REFERÊNCIAS

ASSOCIAÇÃO BRASILEIRA DE NORMAS TÉCNICAS. **NBR 6023: Informação e documentação: referências: elaboração**. Rio de Janeiro: ABNT, 2018.

ASSOCIAÇÃO BRASILEIRA DE NORMAS TÉCNICAS. **NBR 14724: Informação e documentação: trabalhos acadêmicos: apresentação**. Rio de Janeiro: ABNT, 2011.

OPENAPI INITIATIVE. **OpenAPI Specification**. Disponível em: `https://spec.openapis.org/oas/latest.html`. Acesso em: 14 jul. 2026.

EXPRESS. **Express documentation**. Disponível em: `https://expressjs.com/`. Acesso em: 14 jul. 2026.

SWAGGER. **Swagger UI documentation**. Disponível em: `https://swagger.io/tools/swagger-ui/`. Acesso em: 14 jul. 2026.
