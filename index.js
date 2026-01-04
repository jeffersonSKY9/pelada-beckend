// index.js
const express = require("express");
const cors = require("cors");
const app = express();
const peladasRouter = require("./routes/peladas"); // seu arquivo de rotas

app.use(cors());
app.use(express.json());

app.use("/api/peladas", peladasRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
