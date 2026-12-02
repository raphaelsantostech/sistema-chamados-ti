# Sistema de Chamados de TI — Anotações de Estudo

## 1. Sobre o projeto

Projeto desenvolvido para praticar HTML, CSS e JavaScript, simulando um sistema de gerenciamento de solicitações de suporte técnico.

O sistema permite:
- Visualizar os indicadores de chamados.
- Cadastrar novos chamados.
- Informar solicitante, título, descrição, categoria e prioridade.
- Visualizar os chamados em uma tabela.
- Alterar o status dos chamados.

## 2. Estrutura dos arquivos

- `index.html`: estrutura e elementos da página.
- `style.css`: aparência visual e organização dos elementos.
- `script.js`: funcionalidades e manipulação dos dados.
- `anotacoes-javascript.md`: documentação e explicações do projeto.

## 3. JavaScript — Conceitos aprendidos

### 3.1. Variáveis com const

Utilizamos `const` para declarar variáveis que não terão sua referência substituída.

Exemplo:

```javascript
const formulario = document.getElementById("formChamado");
```

Nesse caso, estamos armazenando na variável `formulario` o elemento HTML que possui o identificador `formChamado`.

### 3.2. Arrays

Um array permite armazenar vários elementos em uma única variável.

Exemplo:

```javascript
const chamados = [
    {
        id: 1,
        titulo: "Computador não liga",
        categoria: "Hardware",
        prioridade: "Alta",
        status: "Aberto"
    }
];
```

No projeto, o array `chamados` armazena os registros do sistema.

### 3.3. Objetos

Um objeto organiza informações relacionadas em propriedades.

Exemplo:

```javascript
const novoChamado = {
    id: 1,
    solicitante: "Raphael",
    titulo: "Computador não liga",
    categoria: "Hardware",
    prioridade: "Alta",
    status: "Aberto"
};
```

Cada propriedade representa uma informação do chamado.

### 3.4. Funções

Uma função agrupa instruções que executam determinada tarefa.

Exemplo:

```javascript
function atualizarIndicadores() {
    const total = chamados.length;
}
```

No projeto, a função `atualizarIndicadores()` calcula os números apresentados no painel.

### 3.5. Método filter()

O método `filter()` percorre um array e retorna os elementos que atendem a uma condição.

Exemplo:

```javascript
const abertos = chamados.filter(
    chamado => chamado.status === "Aberto"
).length;
```

Nesse caso, contamos quantos chamados possuem o status "Aberto".

### 3.6. Propriedade length

A propriedade `length` informa a quantidade de elementos de um array ou o tamanho de uma string.

Exemplo:

```javascript
const total = chamados.length;
```

Retorna a quantidade de chamados cadastrados no array.

### 3.7. getElementById()

Permite localizar um elemento HTML pelo seu identificador (`id`).

Exemplo:

```javascript
const titulo = document.getElementById("titulo");
```

Utilizamos esse recurso para acessar os campos do formulário.

### 3.8. addEventListener()

Permite acompanhar eventos que acontecem na página.

Exemplo:

```javascript
formulario.addEventListener("submit", function(event) {
    // Instruções executadas no envio do formulário
});
```

No projeto, utilizamos o evento `submit` para identificar quando o usuário envia um chamado.

### 3.9. preventDefault()

Impede o comportamento padrão de um evento.

Exemplo:

```javascript
event.preventDefault();
```

No formulário, evita que a página seja recarregada durante o envio.

### 3.10. push()

Adiciona um novo elemento ao final de um array.

Exemplo:

```javascript
chamados.push(novoChamado);
```

No projeto, adiciona o novo chamado à lista armazenada na variável `chamados`.

### 3.11. reset()

Restaura os campos do formulário para seus valores iniciais.

Exemplo:

```javascript
formulario.reset();
```

Utilizamos esse comando depois do cadastro para limpar os campos e permitir um novo preenchimento.

### 3.12. textContent

Permite acessar ou modificar o conteúdo textual de um elemento HTML.

Exemplo:

```javascript
document.getElementById("totalChamados").textContent = total;
```

No projeto, atualiza os números dos indicadores do painel.

## 4. Funcionamento do cadastro

Quando o usuário envia o formulário, o JavaScript:

1. Impede o recarregamento da página.
2. Captura as informações preenchidas.
3. Cria um objeto com os dados do chamado.
4. Adiciona o objeto ao array `chamados`.
5. Atualiza os indicadores.
6. Atualiza a tabela de chamados.
7. Limpa o formulário.

## 5. Observação importante sobre os dados

Atualmente, os chamados são armazenados em um array JavaScript na memória do navegador.

Isso significa que os registros cadastrados durante a execução não são mantidos permanentemente. Ao atualizar ou fechar a página, os novos registros podem ser perdidos.

Uma das próximas evoluções será estudar formas de persistir esses dados.

## 6. Controle de versão com Git

Utilizamos Git para registrar as alterações realizadas no projeto.

Comandos estudados:

```bash
git status
```
Verifica as alterações nos arquivos.

```bash
git add .
```
Prepara os arquivos para serem registrados.

```bash
git commit -m "Descrição da alteração"
```
Registra uma versão do projeto.

```bash
git push
```
Envia as alterações para o GitHub.

## 7. Objetivo de aprendizagem

Consolidar conhecimentos em desenvolvimento web, praticando a integração entre HTML, CSS e JavaScript por meio de um projeto funcional, com evolução gradual das funcionalidades.

## Persistência de dados com localStorage

### O que é localStorage?

O `localStorage` permite armazenar informações diretamente no navegador. Os dados permanecem disponíveis mesmo depois de atualizar a página ou fechar e abrir o navegador.

### Métodos utilizados

**1. localStorage.getItem()**

Recupera um dado armazenado no navegador.

```javascript
const chamadosSalvos = localStorage.getItem("chamados");
```

**2. JSON.parse()**

Converte um texto JSON em um objeto ou array JavaScript.

```javascript
JSON.parse(chamadosSalvos);
```

**3. JSON.stringify()**

Converte um objeto ou array JavaScript em texto JSON.

```javascript
JSON.stringify(chamados);
```

**4. localStorage.setItem()**

Armazena uma informação no navegador.

```javascript
localStorage.setItem("chamados", JSON.stringify(chamados));
```

### Função salvarChamados()

Criamos uma função responsável por salvar a lista de chamados:

```javascript
function salvarChamados() {
    localStorage.setItem("chamados", JSON.stringify(chamados));
}
```

### Recuperação dos chamados

No início do arquivo `script.js`, utilizamos:

```javascript
const chamadosSalvos = localStorage.getItem("chamados");

const chamados = chamadosSalvos
    ? JSON.parse(chamadosSalvos)
    : [
        // Chamados iniciais
    ];
```

O operador ternário verifica se existem chamados salvos. Se existirem, recupera os dados. Caso contrário, utiliza a lista inicial.

### Quando salvar os dados?

Chamamos `salvarChamados()` em dois momentos:

- Depois de cadastrar um novo chamado, após `chamados.push(novoChamado)`.
- Depois de alterar o status de um chamado.

### Resultado no projeto

Agora os chamados cadastrados e suas alterações de status permanecem salvos no navegador após atualizar a página.

**Importante:** o localStorage armazena os dados apenas naquele navegador e dispositivo. Ele não sincroniza automaticamente os dados entre o computador de casa e o computador do trabalho. Para isso, futuramente precisaremos de um backend com banco de dados.

### Novos conceitos aprendidos

- localStorage
- getItem()
- setItem()
- JSON.parse()
- JSON.stringify()
- Persistência de dados
- Operador ternário


## Etapa: Enviando dados em formato JSON com Node.js

### 1. O que é JSON?

JSON (JavaScript Object Notation) é um formato utilizado para organizar e transmitir dados entre sistemas.

Exemplo de um objeto JavaScript:

```javascript
const chamado = {
    id: 1,
    titulo: "Computador não liga",
    setor: "Recursos Humanos",
    status: "Aberto"
};
```

### 2. Content-Type: application/json

O cabeçalho informa ao navegador o formato do conteúdo enviado pelo servidor.

```javascript
res.writeHead(200, {
    "Content-Type": "application/json; charset=utf-8"
});
```

- `application/json`: informa que a resposta está no formato JSON.
- `charset=utf-8`: define a codificação dos caracteres.
- `200`: indica que a requisição foi atendida com sucesso.

### 3. JSON.stringify()

O método `JSON.stringify()` transforma um objeto JavaScript em uma representação textual JSON.

```javascript
res.end(JSON.stringify(chamado));
```

- `chamado`: objeto que contém os dados.
- `JSON.stringify()`: converte o objeto em texto JSON.
- `res.end()`: envia a resposta e encerra a comunicação HTTP.

### 4. Resultado do teste

Acessando `http://localhost:3000/chamados`, o servidor retorna:

```json
{
    "id": 1,
    "titulo": "Computador não liga",
    "setor": "Recursos Humanos",
    "status": "Aberto"
}
```

### 5. O que foi aprendido?

- Configurar o cabeçalho HTTP para JSON.
- Entender a diferença entre texto simples e JSON.
- Converter objetos JavaScript com `JSON.stringify()`.
- Enviar dados ao navegador usando `res.end()`.

**Resultado:** primeira rota da API retornando um chamado em formato JSON.


## Trabalhando com arrays de objetos na API

### 1. O que é um array de objetos?

Um array é uma estrutura utilizada para armazenar vários elementos em uma única variável.

Quando armazenamos objetos dentro de um array, podemos organizar vários registros com suas respectivas propriedades.

Exemplo:

```javascript
const chamados = [
    {
        id: 1,
        titulo: "Computador não liga",
        setor: "Recursos Humanos",
        status: "Aberto"
    },
    {
        id: 2,
        titulo: "Impressora não funciona",
        setor: "Financeiro",
        status: "Em andamento"
    },
    {
        id: 3,
        titulo: "Problema de acesso ao sistema",
        setor: "Educação",
        status: "Concluído"
    }
];
```

### 2. Entendendo a estrutura

- `const chamados`: declara a variável que armazenará os registros.
- `[` e `]`: delimitam o array.
- `{` e `}`: delimitam cada objeto.
- A vírgula separa um objeto do outro.
- Cada objeto representa um chamado com suas próprias informações.

### 3. Retornando vários chamados em JSON

Para enviar os chamados pela API, utilizamos:

```javascript
res.end(JSON.stringify(chamados));
```

O método `JSON.stringify()` transforma o array de objetos JavaScript em uma representação de texto no formato JSON.

### 4. Diferença entre objeto e array de objetos

**Objeto único:**

```javascript
const chamado = {
    id: 1,
    titulo: "Computador não liga"
};
```

**Array de objetos:**

```javascript
const chamados = [
    { id: 1, titulo: "Computador não liga" },
    { id: 2, titulo: "Impressora não funciona" }
];
```

### 5. O que aprendemos nesta etapa?

- Criar um array de objetos.
- Organizar vários chamados em uma única variável.
- Utilizar identificadores (`id`) para diferenciar os registros.
- Retornar vários registros pela API.
- Utilizar `JSON.stringify()` para converter os dados em JSON.

**Aplicação no projeto:** o endpoint `/chamados` agora retorna uma lista com três chamados, em vez de retornar apenas um objeto.


## Consultando chamados por ID com Node.js

Nesta etapa, evoluímos nossa API para permitir a consulta de todos os chamados ou de um chamado específico.

### 1. Array de objetos

Criamos um array chamado `chamados`, contendo vários objetos.

Cada objeto representa um chamado e possui:
- id
- titulo
- setor
- status

O array foi declarado fora do `http.createServer`, permitindo que todas as rotas acessem os mesmos dados.

### 2. Identificando uma rota com startsWith()

Utilizamos:

```javascript
caminho.startsWith("/chamados/")
```

Esse método verifica se o endereço começa com `/chamados/`.

### 3. Extraindo o ID com split()

Utilizamos:

```javascript
const id = Number(caminho.split("/")[2]);
```

O método `split("/")` divide o endereço em partes.

Exemplo:

`/chamados/2`

Resultado:
- posição 0: ""
- posição 1: "chamados"
- posição 2: "2"

O `Number()` converte o texto "2" em número.

### 4. Localizando um chamado com find()

Utilizamos:

```javascript
const chamadoEncontrado = chamados.find(
    (chamado) => chamado.id === id
);
```

O método `find()` procura no array o primeiro objeto que atende à condição.

### 5. Verificando se o chamado existe

Utilizamos:

```javascript
if (chamadoEncontrado) {
    // Chamado encontrado
} else {
    // Chamado não encontrado
}
```

Se encontrar o chamado, retornamos os dados em JSON.

Se não encontrar, retornamos o status HTTP 404.

### 6. Códigos de resposta HTTP

- 200: solicitação realizada com sucesso.
- 404: recurso não encontrado.

### 7. Testes realizados

| Endereço | Resultado |
|---|---|
| `/chamados` | Retorna todos os chamados |
| `/chamados/2` | Retorna o chamado de ID 2 |
| `/chamados/3` | Retorna o chamado de ID 3 |
| `/chamados/99` | Retorna "Chamado não encontrado" |

### O que aprendemos

- Trabalhar com arrays de objetos.
- Compartilhar dados entre rotas.
- Extrair informações de uma URL.
- Converter texto em número.
- Pesquisar registros com `find()`.
- Retornar respostas HTTP 200 e 404.
