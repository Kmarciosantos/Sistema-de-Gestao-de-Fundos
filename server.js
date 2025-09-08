import express, { json } from "express";
import cors from "cors";
// import { query } from "./db";

const app = express();
app.use(cors());
app.use(json());

// rota inicial
app.get("/", (req, res) => {
  res.send("✅ API Sistema de Fundos ativa!");
});

// // listar fundos
// app.get("/api/fundos", async (req, res) => {
//   try {
//     const [rows] = await query("SELECT * FROM Fundo");
//     res.json(rows);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Erro ao buscar fundos");
//   }
// });

// // listar solicitações
// app.get("/api/solicitacoes", async (req, res) => {
//   try {
//     const [rows] = await query(`
//       SELECT s.*, u.nome AS solicitante, f.nome_fundo
//       FROM Solicitacao s
//       JOIN Usuario u ON s.fk_Usuario_id_usuario = u.id_usuario
//       JOIN Fundo f ON s.fk_Fundo_id_fundo = f.id_fundo
//     `);
//     res.json(rows);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Erro ao buscar solicitações");
//   }
// });

// // listar movimentações
// app.get("/api/movimentacoes", async (req, res) => {
//   try {
//     const [rows] = await query(`
//       SELECT m.*, u.nome AS responsavel, f.nome_fundo
//       FROM Movimentacao m
//       JOIN Usuario u ON m.fk_Usuario_id_usuario = u.id_usuario
//       JOIN Fundo f ON m.fk_Fundo_id_fundo = f.id_fundo
//     `);
//     res.json(rows);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Erro ao buscar movimentações");
//   }
// });

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});
