const http = require("http");
const {
  addWine,
  listarVinhos,
  findWineById,
  updateWine,
  deleteWine,
  deleteAllWine,
} = require("./handlers");

const server = http.createServer((req, res) => {
  const { url, method } = req;
  const [, recurso, id] = url.split("/");

  if (recurso === "vinhos") {
    if (method === "GET") {
      return id ? findWineById(req, res, id) : listarVinhos(req, res);
    } else if (method === "POST") {
      return addWine(req, res);
    } else if (method === "PUT") {
      return updateWine(req, res, id);
    } else if (method === "DELETE") {
      return id ? deleteWine(req, res, id) : deleteAllWine(res);
    } else {
      res.writeHead(404);
      res.end("UPS!!!\nMétodo não encontrado!");
      return;
    }
  }

  res.writeHead(404);
  res.end("UPS!!!\nPágina não encontrada!");
});

const PORT = 3000;
const HOST = "http://localhost";

server.listen(PORT, () =>
  console.log(`Serrvidor rodando em http://localhost:${PORT}`),
);
module.exports = { server };
