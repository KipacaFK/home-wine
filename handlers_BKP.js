const garrafas = [
  { id: 1, nome: "vinho 1" },
  { id: 2, nome: "vinho 2" },
];

const getReqBody = (req) => {
  return new Promise((resolve, reject) => {
    let c = "";
    req.on("data", (chunk) => {
      c += chunk.toString();
    });
    req.on("end", () => {
      try {
        resolve(c ? JSON.parse(c) : {});
      } catch (error) {
        reject(error);
      }
    });
  });
};

const getReqBody2 = (req) => {
  let c = "";

  req.on("data", (chunk) => {
    c += chunk.toString();
  });
  req.on("end", () => {
    c = JSON.parse(c);
  });
};

const listarVinhos = (req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(garrafas));
};

const findWineById = (req, res, id) => {
  const vinho = garrafas.find((v) => v.id === parseInt(id));
  if (vinho) {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(vinho));
    return vinho;
  } else {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Vinho não encontrado");
  }
};

const addVinho = (req, res) => {
  let corpo = "";
  req.on("data", (chunk) => {
    corpo += chunk.toString();
  });
  req.on("end", () => {
    corpo = JSON.parse(corpo);

    let newId = garrafas.length > 0 ? Number(garrafas.length) + 1 : 1;
    const vinhoNovo = {
      id: newId,
      nome: corpo.nome + " " + newId,
    };

    garrafas.push(vinhoNovo);
    res.writeHead(201, { "Content-Type": "application/json" });
    res.end(JSON.stringify(vinhoNovo));
  });
};

const updateWine = (req, res, id) => {
  const i = garrafas.findIndex((v) => v.id === parseInt(id));

  if (i > -1) {
    const c1 = getReqBody2(req);
    console.log(c1);

    //garrafas[i].nome = body.nome;
    res.writeHead(200);
    res.end(JSON.stringify(garrafas[i]));
  } else {
    res.writeHead(400);
    res.end(JSON.stringify({ Erro: "Vinho não encontrado!" }));
  }
};

module.exports = { addVinho, listarVinhos, findWineById, updateWine };
