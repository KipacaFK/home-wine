const http = require("http");

const PORT = 3000;

// Helper para ler o body com Promise
const getBody = (req) => {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : null);
      } catch (e) {
        reject(e);
      }
    });
    req.on("error", reject);
  });
};

// Helper para enviar JSON
const sendJSON = (res, statusCode, data) => {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
};

// "Banco de dados" em memória
let usuarios = [
  { id: "1", nome: "João", email: "joao@email.com" },
  { id: "2", nome: "Maria", email: "maria@email.com" },
];

// Rotas
const handleRequest = async (req, res) => {
  const { method, url } = req;

  try {
    // GET /users
    if (method === "GET" && url === "/users") {
      return sendJSON(res, 200, { users: usuarios });
    }

    // GET /users/:id
    if (method === "GET" && url.startsWith("/users/")) {
      const id = url.split("/")[2];
      const user = usuarios.find((u) => u.id === id);
      if (!user) return sendJSON(res, 404, { error: "Usuário não encontrado" });
      return sendJSON(res, 200, user);
    }

    // POST /users
    if (method === "POST" && url === "/users") {
      const data = await getBody(req);
      const novo = { id: String(Date.now()), ...data };
      usuarios.push(novo);
      return sendJSON(res, 201, novo);
    }

    // PUT /users/:id
    if (method === "PUT" && url.startsWith("/users/")) {
      const id = url.split("/")[2];
      const data = await getBody(req);
      const index = usuarios.findIndex((u) => u.id === id);
      if (index === -1) return sendJSON(res, 404, { error: "Não encontrado" });
      usuarios[index] = { ...usuarios[index], ...data };
      return sendJSON(res, 200, usuarios[index]);
    }

    // DELETE /users/:id
    if (method === "DELETE" && url.startsWith("/users/")) {
      const id = url.split("/")[2];
      const index = usuarios.findIndex((u) => u.id === id);
      if (index === -1) return sendJSON(res, 404, { error: "Não encontrado" });
      usuarios.splice(index, 1);
      return sendJSON(res, 200, { message: "Deletado com sucesso" });
    }

    // Rota não encontrada
    sendJSON(res, 404, { error: "Rota não encontrada" });
  } catch (error) {
    sendJSON(res, 400, { error: "Requisição inválida: " + error.message });
  }
};

const server = http.createServer(handleRequest);

server.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
