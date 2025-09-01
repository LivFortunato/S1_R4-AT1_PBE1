const express = require('express');
const app = express();
const PORT = 8081;

app.get("/calculadora", (req, res) => {
    try {
        const { numUm, numDois, operacao } = req.query;

        if (numUm == undefined || isNaN(numUm) || isNaN(numDois) || numDois == undefined || operacao == undefined) {
            return res.status(400).send("Dados obrigatorios não preenchidos")
        }

        const n01 = parseFloat(numUm);
        const n02 = parseFloat(numDois);

        let resultado = 0;

        switch (operacao) {
            case "adicao":
                resultado = n01 + n02;
                break;

            case "subtracao":
                resultado = n01 - n02;
                break;

            case "multiplicacao":
                resultado = n01 * n02;
                break;
            case "divisao":
                resultado = n01 / n02;
            default:
                return res.status(400).send(`Operação inválida!`);
        }

        res.status(200).send(`O resultado é igual: ${resultado}`);

    } catch (error) {
        console.error(`Erro ao realizar operação:${error}`)
        res.send("Erro interno no servidor!")
    }

});

app.listen(PORT, () => {
    console.log(`O servidor rodando na porta ${PORT}`);
});