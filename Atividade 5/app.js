const express = require('express');
const app = express();
const PORT = 3000;

app.get("/saudacao/:nome", (req, res) => {
    try {
        const { nome } = req.params;           
        const { hora } = req.query;           
        const numeroHora = (hora);     

        if (!nome || isNaN(numeroHora) || numeroHora < 0 || numeroHora > 23) {
            return res.status(400).send("Insira um nome e uma hora que sejam válidos (0-23).");
        }

        let saudacao;

        if (numeroHora >= 0 && numeroHora < 12) {
            saudacao = "Bom dia";
        } else if (numeroHora >= 12 && numeroHora < 18) {
            saudacao = "Boa tarde";
        } else {
            saudacao = "Boa noite";
        }

        res.send('${saudacao}, ${nome}');

    } catch (error) {
        console.error(error);
        res.status(500).send("Erro no servidor");
    }
});

app.listen(PORT, () => {
    console.log(`{Servidor rodando em http://localhost:${PORT}`);
});

