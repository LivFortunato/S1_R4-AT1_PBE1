const express = require("express");
const app = express();
const PORT = 3000;

if (ano) {
    return (ano % 4 === 0 && ano % 100 !== 0) || (ano % 400 === 0);
}

app.get('/ano/:ano', (req, res) => {
    try {
        const ano = parseInt(req.params.ano, 10);

        if (isNaN(ano)) {
           return res.status(400).send('Ano inválido. Por favor, forneça um número.');
        }

        let resultado;
        switch (true) {
            case (ano):
                resultado = `O ano ${ano} é bissexto.`;
                break;
            default:
                resultado = `O ano ${ano} não é bissexto.`;
        }

        res.send(resultado);
    } catch (erro) {
        console.error('Erro:', erro.message);
        res.status(400).send(erro.message);
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
