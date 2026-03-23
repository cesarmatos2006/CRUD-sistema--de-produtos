const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const db = new sqlite3.Database("database.db");

db.run (`
    CREATE TABLE IF NOT EXISTS produtos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT,
    preco REAL,
    categoria TEXT
    )`
);

app.post("/prudutos", (req,res) => {
    const {nome, preco, categoria} = req.body;

    if(!nome || preco <= 0) {
        return res.status(400).json({erro: "Dados inválidos"});
    }

    db.run(
        `INSERT INTO produtos (nome, preco, categoria) VALUES (?, ?, ?)`,
        [nome, preco, categoria],
        function(err) {
            if (err) return res.status(500).json(err);

            res.json({id: this.lastID});
        }
    );
});

app.get("/produtos", (req,res) => {
    db.all("SELECT * FROM produtos", [], (err, rows) => {
        if(err) return res.status(500).json(err);
        res.json(rows);
    });
});

app.put("/produtos/:id", (req, res) => {
    const {nome, preco, categoria} = req.body;
    const {id} = req.params;

    db.run(
        "UPDATE produtos SET nome = ?, preco = ?, categoria = ? WHERE id = ?",
        [nome, preco, categoria, id],
        function (err) {
            if(err) return res.status(500).json(err);
            res.json({atualizado: this.changes});
        }
    );
});

app.delete("/produtos/:id", (req,res) => {
    const {id} = req.params;

    db.run("DELETE FROM produtos WHERE id = ?", id, function(err) {
        if(err) return res.status(500).json(err);
        res.json({ deletado: this.changes });
    });
});

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});