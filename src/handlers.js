const fs = require("fs");

const PATH = "./data.json";

const readDatas = () => {
  const datas = fs.readFileSync(PATH, "utf8");
  return JSON.parse(datas);
};

const writeDatas = (datas) => {
  const dts = JSON.stringify(datas, null, 2);
  fs.writeFileSync(PATH, dts);
};

const garrafas = readDatas();

const getReqBody = (req) => {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(error);
      }
    });
  });
};

const sendJSON = (res, statusCode, data) => {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
};

const listarVinhos = (req, res) => {
  //console.log(dataGarrfas);
  return sendJSON(res, 200, garrafas);
};

const findWineById = (req, res, id) => {
  const vinho = garrafas.find((v) => v.id === parseInt(id));
  if (vinho) {
    return sendJSON(res, 200, vinho);
    //return vinho;
  } else {
    sendJSON(res, 404, { message: "Vinho não encontrado" });
  }
};

const addWine = async (req, res) => {
  if (!getReqBody(req)) return;
  const corpo = await getReqBody(req);

  let newId = garrafas.length > 0 ? Number(garrafas[garrafas.length-1].id) + 1 : 1;
  const vinhoNovo = {
    id: newId,
    nome: corpo.nome + " " + newId,
  };

  garrafas.push(vinhoNovo);
  writeDatas(garrafas);
  sendJSON(res, 201, vinhoNovo);
};

const updateWine = async (req, res, id) => {
  const i = garrafas.findIndex((v) => v.id === parseInt(id));

  if (i > -1) {
    const body = await getReqBody(req);

    garrafas[i].nome = body.nome;
    writeDatas(garrafas);
    sendJSON(res, 200, garrafas[i]);
  } else {
    sendJSON(res, 400, { message: "Vinho não encontrado" });
  }
};

const deleteWine = (req, res, id) => {
  const i = garrafas.findIndex((v) => v.id === parseInt(id));

  if (i > -1) {
    const body = garrafas[i];

    console.log(garrafas.splice(i, 1));
    writeDatas(garrafas);
    sendJSON(res, 200, body);
  } else {
    sendJSON(res, 400, { message: "Vinho não encontrado" });
  }
};

const deleteAllWine = (res) => {
  if (garrafas.length > 0) {
    garrafas.splice(garrafas[0]);
    writeDatas(garrafas);
    sendJSON(res, 200, { Message: "Todos os dados foram Deletados!" });
  } else {
    sendJSON(res, 400, { message: "Garrafeira vazia!" });
  }
};

module.exports = {
  addWine,
  listarVinhos,
  findWineById,
  updateWine,
  deleteWine,
  deleteAllWine,
};
