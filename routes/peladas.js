const express = require("express");
const router = express.Router();

let peladas = [];

// Criar pelada
router.post("/", (req, res) => {
  peladas.push({
    nome: req.body.nome,
    local: req.body.local,
    jogadores: [],
    times: []
  });
  res.json({ message: "Pelada criada" });
});

// Listar peladas
router.get("/", (req, res) => {
  res.json(peladas);
});

// Adicionar jogador
router.post("/:index/jogadores", (req, res) => {
  const pelada = peladas[req.params.index];
  pelada.jogadores.push(req.body);
  res.json({ message: "Jogador adicionado" });
});

// Sortear times
router.post("/:index/sortear", (req, res) => {
  const pelada = peladas[req.params.index];
  const porTime = Number(req.body.porTime);

  const jogadores = [...pelada.jogadores];
  jogadores.sort(() => Math.random() - 0.5);

  const times = [];
  while (jogadores.length) {
    times.push(jogadores.splice(0, porTime));
  }

  pelada.times = times;
  res.json(pelada); // 🔥 IMPORTANTE
});

module.exports = router;


