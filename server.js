// Importa o módulo HTTP do Node.js
const http = require("http");

// Lista de chamados
const chamados = [
  {
    id: 1,
    titulo: "Computador não liga",
    setor: "Recursos Humanos",
    status: "Aberto",
  },
  {
    id: 2,
    titulo: "Impressora não funciona",
    setor: "Financeiro",
    status: "Em andamento",
  },
  {
    id: 3,
    titulo: "Problema de acesso ao sistema",
    setor: "Educação",
    status: "Concluído",
  },
  {
    id: 4,
    titulo: "Impressora não funciona",
    setor: "Financeiro",
    status: "Em andamento",
  },
];

// Cria o servidor
const servidor = http.createServer((req, res) => {

  // Exibe no terminal o endereço solicitado pelo navegador
  console.log("Endereço solicitado:", req.url);

  // Extrai o caminho da URL
  const caminho = new URL(
    req.url,
    `http://${req.headers.host}`
  ).pathname;

  console.log("Caminho acessado:", caminho);
  console.log("Método recebido:", req.method);

  // Rota inicial
  if (req.method === "GET" && caminho === "/") {
    res.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8",
    });

    res.end("API do Sistema de Chamados TI");

  // Rota para consultar todos os chamados
  } else if (req.method === "GET" && caminho === "/chamados") {
    res.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8",
    });

    res.end(JSON.stringify(chamados, null, 2));

  // Rota para cadastrar um novo chamado
  } else if (req.method === "POST" && caminho === "/chamados") {

    let corpo = "";

    // Recebe os dados enviados
    req.on("data", (parte) => {
      corpo += parte;
    });

    // Processa os dados recebidos
    req.on("end", () => {
      try {
        const novoChamado = JSON.parse(corpo);

        // Gera o próximo ID automaticamente
        novoChamado.id = chamados.length > 0
          ? Math.max(...chamados.map(c => c.id)) + 1
          : 1;

        // Adiciona o chamado à lista
        chamados.push(novoChamado);

        res.writeHead(201, {
          "Content-Type": "application/json; charset=utf-8",
        });

        res.end(JSON.stringify(novoChamado, null, 2));

      } catch (erro) {
        res.writeHead(400, {
          "Content-Type": "text/plain; charset=utf-8",
        });

        res.end("Dados inválidos");
      }
    });

  // Rota para consultar um chamado pelo ID
  } else if (
    req.method === "GET" &&
    caminho.startsWith("/chamados/")
  ) {
    const id = Number(caminho.split("/")[2]);

    const chamadoEncontrado = chamados.find(
      (chamado) => chamado.id === id
    );

    if (chamadoEncontrado) {
      res.writeHead(200, {
        "Content-Type": "application/json; charset=utf-8",
      });

      res.end(JSON.stringify(chamadoEncontrado, null, 2));

    } else {
      res.writeHead(404, {
        "Content-Type": "text/plain; charset=utf-8",
      });

      res.end("Chamado não encontrado");
    }

  // Rota inexistente
  } else {
    res.writeHead(404, {
      "Content-Type": "text/plain; charset=utf-8",
    });

    res.end("Rota não encontrada");
  }
});

// Define a porta do servidor
const PORTA = 3000;

// Inicia o servidor
servidor.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});
