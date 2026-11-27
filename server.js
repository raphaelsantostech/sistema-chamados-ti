// Importa o módulo HTTP do Node.js
const http = require("http");

// Cria o servidor
const servidor = http.createServer((req, res) => {
  // Exibe no terminal o endereço solicitado pelo navegador
  console.log("Endereço solicitado:", req.url);

  const caminho = new URL(req.url, `http://${req.headers.host}`).pathname;

  console.log("Caminho acessado:", caminho);

  // Verifica se foi solicitada a página inicial
  if (caminho === "/") {
    // Define o status e o tipo de conteúdo da resposta
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });

    // Envia a resposta da página inicial
    res.end("API do Sistema de Chamados TI");
  } else if (caminho === "/chamados") {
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
    ];

    // Define o status e o tipo de conteúdo da resposta
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });

    // Envia os dados do chamado em formato JSON
    res.end(JSON.stringify(chamados));
  } else if (caminho.startsWith("/chamados/")) {
    const id = Number(caminho.split("/")[2]);
    const chamadoEncontrado = chamados.find((chamado) => chamado.id === id);
    if (chamadoEncontrado) {
              // Retorna sucesso
        res.writeHead(200, {
            "Content-Type": "application/json; charset=utf-8"
        });

        // Envia somente o chamado encontrado
        res.end(JSON.stringify(chamadoEncontrado));
  } else {
    // Define o status de endereço não encontrado
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });

    // Envia a mensagem de erro
    res.end("Chamado não encontrado");
  }
});

// Define a porta do servidor
const PORTA = 3000;

// Inicia o servidor
servidor.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});
